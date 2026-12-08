from django.contrib import admin
from .models import Author, Category, Student, Book, Issue


@admin.register(Author)
class AuthorAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'email', 'bio')
    search_fields = ('name', 'email')


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'description')
    search_fields = ('name',)


@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = ('id', 'name', 'email', 'phone')
    search_fields = ('name', 'email')


@admin.register(Book)
class BookAdmin(admin.ModelAdmin):
    list_display = (
        'id', 'title', 'isbn', 'author',
        'category', 'total_copies', 'available_copies'
    )
    search_fields = ('title', 'isbn')


@admin.register(Issue)
class IssueAdmin(admin.ModelAdmin):
    list_display = (
        'id', 'student', 'book',
        'issue_date', 'return_date', 'is_returned'
    )
    search_fields = ('student__name', 'book__title')