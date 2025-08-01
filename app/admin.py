from django.contrib import admin
from .models import Contact, Project, Skill, Certification

@admin.register(Contact)
class ContactAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'created_at')
    search_fields = ('name', 'email')

@admin.register(Certification)
class CertificationAdmin(admin.ModelAdmin):
    list_display = ('name', 'issuer', 'issue_date')

admin.site.register(Project)
admin.site.register(Skill)
