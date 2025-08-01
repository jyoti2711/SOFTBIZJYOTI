from django.shortcuts import render
from django.http import JsonResponse
from django.core.mail import send_mail
from .models import Contact
from .models import Certification   # ✅ yahi missing hoga

# Basic page views
def index(request):
    return render(request, 'index.html')

def about(request):
    return render(request, 'about.html')

def portfolio(request):
    return render(request, 'portfolio.html')

def price(request):
    return render(request, 'price.html')

def project(request):
    return render(request, 'project.html')

def service(request):
    return render(request, 'service.html')

def skills(request):
    return render(request, 'skills.html')

from django.shortcuts import render
from .models import Certification

def certification(request):
    certifications = Certification.objects.all()[:100]  # sirf 100 limit
    return render(request, 'certification.html', {'certifications': certifications})
    
# Contact form view
def contact_view(request):
    if request.method == 'POST':
        name = request.POST.get('name')
        email = request.POST.get('email')
        message = request.POST.get('message')

        if name and email and message:
            # Save to database
            Contact.objects.create(name=name, email=email, message=message)

            # Send email
            send_mail(
                subject=f"Contact Form Submission from {name}",
                message=message,
                from_email=email,
                recipient_list=['jyotikumarimuza@gmail.com'],
                fail_silently=False,
            )

            return JsonResponse({'status': 'success', 'message': 'Message sent successfully!'})
        else:
            return JsonResponse({'status': 'error', 'message': 'Please fill all fields.'})

    return render(request, 'contact.html')
