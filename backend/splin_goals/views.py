from datetime import date
from decimal import Decimal
from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.response import Response
from django.contrib.auth.models import User

from .models import Group, Membership, Goal, Contribution
from .serializers import GroupSerializer, GoalSerializer, ContributionSerializer


def get_actor_user(request):
    if request.user and request.user.is_authenticated:
        return request.user
    # Fallback guest user for demo usage without auth
    guest, _ = User.objects.get_or_create(username="guest")
    return guest


class GroupViewSet(viewsets.ModelViewSet):
    queryset = Group.objects.all().select_related("created_by")
    serializer_class = GroupSerializer
    permission_classes = [permissions.AllowAny]

    def perform_create(self, serializer):
        actor = get_actor_user(self.request)
        group = serializer.save(created_by=actor)
        Membership.objects.create(user=actor, group=group, is_admin=True)


class GoalViewSet(viewsets.ModelViewSet):
    queryset = Goal.objects.all().select_related("group", "created_by")
    serializer_class = GoalSerializer
    permission_classes = [permissions.AllowAny]

    def perform_create(self, serializer):
        actor = get_actor_user(self.request)
        serializer.save(created_by=actor)

    @action(detail=True, methods=["post"], permission_classes=[permissions.AllowAny])
    def contribute(self, request, pk=None):
        goal = self.get_object()
        amount = Decimal(request.data.get("amount", "0") or "0")
        note = request.data.get("note", "")
        if amount <= 0:
            return Response({"detail": "Amount must be positive"}, status=status.HTTP_400_BAD_REQUEST)
        actor = get_actor_user(request)
        Contribution.objects.create(goal=goal, user=actor, amount=amount, note=note)
        serializer = self.get_serializer(goal)
        return Response(serializer.data)

    @action(detail=True, methods=["get"], permission_classes=[permissions.AllowAny])
    def suggestions(self, request, pk=None):
        goal = self.get_object()
        remaining = Decimal(goal.target_amount) - Decimal(goal.total_contributed)
        remaining = max(remaining, Decimal("0"))
        days_left = (goal.deadline - date.today()).days if goal.deadline else None

        tips = []
        if remaining > 0:
            tips.append(
                f"If you skip one pizza party this week, you’ll reach ‘{goal.name}’ sooner! 🍕"
            )
            tips.append(
                "Reduce your snack budget by ₹200 and boom 💥, the goal comes sooner."
            )
        if days_left is not None and days_left <= 7 and remaining > 0:
            tips.append("Just a little push! Chip in a bit more to beat the deadline ⏰")

        return Response(
            {
                "goal_id": goal.id,
                "remaining_in_inr": f"₹{remaining:,.2f}",
                "progress_percent": goal.progress_percent,
                "suggestions": tips,
            }
        )


class ContributionViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Contribution.objects.all().select_related("goal", "user")
    serializer_class = ContributionSerializer
    permission_classes = [permissions.AllowAny]



