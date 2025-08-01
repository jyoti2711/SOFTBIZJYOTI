from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='home'),  
    path('index/', views.index, name='index_page'),

    path('contact/', views.contact_view, name='contact'),
    path('about/', views.about, name='about'),
    path('portfolio/', views.portfolio, name='portfolio'),
    path('price/', views.price, name='price'),
    path('project/', views.project, name='project'),
    path('service/', views.service, name='service'),
    path('skills/', views.skills, name='skills'),
    path('certification/', views.certification, name='certification'),

]
