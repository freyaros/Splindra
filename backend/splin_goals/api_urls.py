from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import GroupViewSet, GoalViewSet, ContributionViewSet

router = DefaultRouter()
router.register(r"groups", GroupViewSet)
router.register(r"goals", GoalViewSet)
router.register(r"contributions", ContributionViewSet)

urlpatterns = [
    path("", include(router.urls)),
]



