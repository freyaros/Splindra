from rest_framework import serializers
from .models import Group, Membership, Goal, Contribution


class UserPublicSerializer(serializers.Serializer):
    id = serializers.IntegerField()
    username = serializers.CharField()


class MembershipSerializer(serializers.ModelSerializer):
    user = UserPublicSerializer(read_only=True)

    class Meta:
        model = Membership
        fields = ["id", "user", "is_admin", "joined_at"]


class GroupSerializer(serializers.ModelSerializer):
    created_by = UserPublicSerializer(read_only=True)
    members = MembershipSerializer(source="memberships", many=True, read_only=True)

    class Meta:
        model = Group
        fields = ["id", "name", "description", "created_by", "created_at", "members"]


class ContributionSerializer(serializers.ModelSerializer):
    user = UserPublicSerializer(read_only=True)

    class Meta:
        model = Contribution
        fields = ["id", "user", "amount", "note", "created_at"]


class GoalSerializer(serializers.ModelSerializer):
    group = serializers.PrimaryKeyRelatedField(queryset=Group.objects.all())
    created_by = UserPublicSerializer(read_only=True)
    contributions = ContributionSerializer(many=True, read_only=True)
    total_contributed = serializers.DecimalField(max_digits=12, decimal_places=2, read_only=True)
    progress_percent = serializers.FloatField(read_only=True)

    class Meta:
        model = Goal
        fields = [
            "id",
            "group",
            "name",
            "target_amount",
            "deadline",
            "created_by",
            "created_at",
            "total_contributed",
            "progress_percent",
            "contributions",
        ]



