from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from .models import Book, Author, Category, Student
import json


# Home API
def home(request):
    return JsonResponse({
        "message": "Library Management System Backend is Running"
    })


# Get all books from Database
def book_list(request):
    books = Book.objects.select_related(
        'author', 'category'
    ).all()

    book_data = []

    for book in books:
        book_data.append({
            "id": book.id,
            "title": book.title,
            "isbn": book.isbn,

            "author_id": book.author.id,
            "author": book.author.name,

            "category_id": book.category.id,
            "category": book.category.name,

            "total_copies": book.total_copies,
            "available_copies": book.available_copies,

            "published_date": (
                book.published_date.isoformat()
                if book.published_date else None
            )
        })

    return JsonResponse({"books": book_data})


# Add a new book to Database
@csrf_exempt
def add_book(request):

    if request.method != "POST":
        return JsonResponse({
            "error": "Only POST method is allowed"
        }, status=405)

    try:
        data = json.loads(request.body)

        author = Author.objects.get(id=data["author_id"])
        category = Category.objects.get(id=data["category_id"])

        book = Book.objects.create(
            title=data["title"],
            isbn=data["isbn"],
            author=author,
            category=category,
            total_copies=data.get("total_copies", 1),
            available_copies=data.get("available_copies", 1),
            published_date=data.get("published_date") or None
        )

        return JsonResponse({
            "message": "Book added successfully",
            "book_id": book.id
        }, status=201)

    except (KeyError, ValueError, json.JSONDecodeError):
        return JsonResponse({
            "error": "Invalid or missing book data"
        }, status=400)

    except (Author.DoesNotExist, Category.DoesNotExist):
        return JsonResponse({
            "error": "Author ID or Category ID not found"
        }, status=404)


# Edit / Update Book
@csrf_exempt
def update_book(request, book_id):

    if request.method != "PUT":
        return JsonResponse({
            "error": "Only PUT method is allowed"
        }, status=405)

    try:
        data = json.loads(request.body)

        book = Book.objects.get(id=book_id)

        if "title" in data:
            book.title = data["title"]

        if "isbn" in data:
            book.isbn = data["isbn"]

        if "author_id" in data:
            book.author = Author.objects.get(id=data["author_id"])

        if "category_id" in data:
            book.category = Category.objects.get(id=data["category_id"])

        if "total_copies" in data:
            book.total_copies = data["total_copies"]

        if "available_copies" in data:
            book.available_copies = data["available_copies"]

        if "published_date" in data:
            book.published_date = data["published_date"] or None

        book.save()

        return JsonResponse({
            "message": "Book updated successfully"
        })

    except Book.DoesNotExist:
        return JsonResponse({
            "error": "Book not found"
        }, status=404)

    except (Author.DoesNotExist, Category.DoesNotExist):
        return JsonResponse({
            "error": "Author or Category not found"
        }, status=404)

    except (KeyError, ValueError, json.JSONDecodeError):
        return JsonResponse({
            "error": "Invalid book data"
        }, status=400)


# Delete Book
@csrf_exempt
def delete_book(request, book_id):

    if request.method != "DELETE":
        return JsonResponse({
            "error": "Only DELETE method is allowed"
        }, status=405)

    try:
        book = Book.objects.get(id=book_id)

        book.delete()

        return JsonResponse({
            "message": "Book deleted successfully"
        })

    except Book.DoesNotExist:
        return JsonResponse({
            "error": "Book not found"
        }, status=404)

    # GET: Display Students
def student_list(request):
    students = Student.objects.all().order_by('id')

    student_data = []

    for student in students:
        student_data.append({
            "id": student.id,
            "name": student.name,
            "email": student.email,
            "phone": student.phone,
            "address": student.address,
            "created_at": student.created_at.isoformat()
        })

    return JsonResponse({"students": student_data})


# POST: Add Student
@csrf_exempt
def add_student(request):
    if request.method != "POST":
        return JsonResponse(
            {"error": "Only POST method is allowed"},
            status=405
        )

    try:
        data = json.loads(request.body)

        student = Student.objects.create(
            name=data["name"],
            email=data["email"],
            phone=data["phone"],
            address=data["address"]
        )

        return JsonResponse({
            "message": "Student added successfully",
            "student_id": student.id
        }, status=201)

    except Student.DoesNotExist:
        return JsonResponse({"error": "Student not found"}, status=404)

    except Exception as e:
        return JsonResponse({"error": str(e)}, status=400)


# DELETE: Delete Student
@csrf_exempt
def delete_student(request, student_id):
    if request.method != "DELETE":
        return JsonResponse(
            {"error": "Only DELETE method is allowed"},
            status=405
        )

    try:
        student = Student.objects.get(id=student_id)
        student.delete()

        return JsonResponse({
            "message": "Student deleted successfully"
        })

    except Student.DoesNotExist:
        return JsonResponse({"error": "Student not found"}, status=404)
