from django.db import models

# Create your models here.

class TodoTable(models.Model):
    title = models.CharField(max_length=100)
    discription = models.CharField(max_length=1000)
    completed = models.BooleanField()
    created = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
