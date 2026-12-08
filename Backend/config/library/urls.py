
from django.urls import path
from . import views

urlpatterns = [
    # Home API
    path('', views.home, name='home'),

    # Book APIs
    path('books/', views.book_list, name='book_list'),
    path('add-book/', views.add_book, name='add_book'),
    path('update-book/<int:book_id>/', views.update_book, name='update_book'),
    path('delete-book/<int:book_id>/', views.delete_book, name='delete_book'),

    # Student APIs
    path('students/', views.student_list, name='student_list'),
    path('add-student/', views.add_student, name='add_student'),
    path('delete-student/<int:student_id>/', views.delete_student, name='delete_student'),
]
