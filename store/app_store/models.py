from django.db import models

class Customer(models.Model):
    full_name = models.CharField(max_length=100) # React must send "name"
    email = models.CharField(max_length=100)
    phone = models.CharField(max_length=20)

class Product(models.Model):
    product_name = models.CharField(max_length=100)
    expire_date = models.DateField()
    made_date = models.DateField()
    price = models.IntegerField()

class Order(models.Model):
    order_date = models.DateField()
    customer = models.ForeignKey(Customer, on_delete=models.CASCADE)

class OrderItem(models.Model):
    order = models.ForeignKey(Order, on_delete=models.CASCADE)
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
