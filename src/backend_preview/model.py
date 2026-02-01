
from django.db import models

class APIClient(models.Model):
    name = models.CharField(max_length=100)
    api_key = models.CharField(max_length=50, unique=True)
    quota_limit = models.IntegerField(default=1000)
    current_usage = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)

    def usage_percent(self):
        return (self.current_usage / self.quota_limit) * 100