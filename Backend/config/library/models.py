
from django.db import models


# 1. Author Model
class Author(models.Model):
    name = models.CharField(max_length=100, blank=True, null=True)
    email = models.EmailField(blank=True, null=True)
    bio = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.name or "Unknown Author"


# 2. Category Model
class Category(models.Model):
    name = models.CharField(max_length=100, blank=True, null=True)
    description = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.name or "Unknown Category"


# 3. Student Model
class Student(models.Model):
    name = models.CharField(max_length=100, blank=True, null=True)
    email = models.EmailField(unique=True, blank=True, null=True)
    phone = models.CharField(max_length=15, blank=True, null=True)
    address = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True, null=True, blank=True)

    def __str__(self):
        return self.name or "Unknown Student"


# 4. Book Model
class Book(models.Model):
    title = models.CharField(max_length=200, blank=True, null=True)
    isbn = models.CharField(max_length=20, unique=True, blank=True, null=True)

    author = models.ForeignKey(
        Author,
        on_delete=models.CASCADE,
        related_name='books',
        blank=True,
        null=True
    )

    category = models.ForeignKey(
        Category,
        on_delete=models.CASCADE,
        related_name='books',
        blank=True,
        null=True
    )

    total_copies = models.PositiveIntegerField(default=1, blank=True, null=True)
    available_copies = models.PositiveIntegerField(default=1, blank=True, null=True)

    published_date = models.DateField(blank=True, null=True)

    def __str__(self):
        return self.title or "Unknown Book"


# 5. Issue / Return Model
class Issue(models.Model):
    student = models.ForeignKey(
        Student,
        on_delete=models.CASCADE,
        blank=True,
        null=True
    )

    book = models.ForeignKey(
        Book,
        on_delete=models.CASCADE,
        blank=True,
        null=True
    )

    issue_date = models.DateField(auto_now_add=True, blank=True, null=True)
    due_date = models.DateField(blank=True, null=True)
    return_date = models.DateField(blank=True, null=True)
    is_returned = models.BooleanField(default=False, blank=True)

    def __str__(self):
        return f"{self.student or 'Unknown Student'} - {self.book or 'Unknown Book'}"
