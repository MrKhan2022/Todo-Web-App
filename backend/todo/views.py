from django.shortcuts import render
from rest_framework import viewsets, permissions
from rest_framework.response import Response
from .models import TodoTable
from .serializers import TodoSerializer
# Create your views here.

class TodoViewSet(viewsets.ViewSet):
    permission_classes = [permissions.AllowAny]
    queryset = TodoTable.objects.all()
    serializer_class = TodoSerializer

    def list(self, request):
        queryset = TodoTable.objects.all()
        serializer = self.serializer_class(queryset, many=True)
        return Response(serializer.data)

    def create(self, request):
        serializer = self.serializer_class(data = request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        else:
            return Response(serializer.errors, status=400)

    def retrieve(self, request, pk=None):
        queryset = self.queryset.get(pk = pk)
        serializer = self.serializer_class(queryset)
        return Response(serializer.data)

    def update(self, request, pk=None):
        queryset = self.queryset.get(pk = pk)
        serializer = self.serializer_class(queryset, data = request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        else:
            return Response(serializer.errors, status=400)

    def destroy(self, request, pk=None):
        queryset = self.queryset.get(pk = pk)
        queryset.delete()
        return Response(status=204)
