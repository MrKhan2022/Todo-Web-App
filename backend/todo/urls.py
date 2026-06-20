from .views import *
from django.contrib import admin
from django.urls import path
from rest_framework.routers import DefaultRouter

router = DefaultRouter()
router.register('todo', TodoViewSet, basename='todo')

urlpatterns = router.urls