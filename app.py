from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
from sqlalchemy import create_engine, Column, Integer, String, DateTime, Numeric, BigInteger, ForeignKey
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, relationship
from datetime import datetime
import os

app = Flask(__name__, static_folder='.')
CORS(app)

# Database setup
DATABASE_URL = 'sqlite:///car_showroom.db'
engine = create_engine(DATABASE_URL, echo=True)
Base = declarative_base()
Session = sessionmaker(bind=engine)

# Database Models
class Employee(Base):
    __tablename__ = 'employee'
    
    employee_id = Column(Integer, primary_key=True, autoincrement=True)
    employee_fname = Column(String(250), nullable=False)
    employee_lname = Column(String(250), nullable=False)
    position = Column(String(200), nullable=False)
    phone = Column(String(50), nullable=False)
    barith_date = Column(DateTime)
    salary = Column(Numeric, nullable=False)
    hire_date = Column(DateTime)
    
    customers = relationship('Customer', back_populates='employee')
    cars = relationship('Car', back_populates='employee')
    sales = relationship('Sale', back_populates='employee')
    promotions = relationship('Promotion', back_populates='employee')

class Customer(Base):
    __tablename__ = 'customers'
    
    customer_id = Column(Integer, primary_key=True, autoincrement=True)
    customer_fname = Column(String(250), nullable=False)
    customer_lname = Column(String(250), nullable=False)
    national_id = Column(BigInteger, nullable=False)
    street = Column(String, nullable=False)
    city = Column(String, nullable=False)
    governorate = Column(String, nullable=False)
    phone = Column(String(30), nullable=False)
    email = Column(String, nullable=False)
    employee_id = Column(Integer, ForeignKey('employee.employee_id', ondelete='CASCADE'), nullable=False)
    
    employee = relationship('Employee', back_populates='customers')
    sales = relationship('Sale', back_populates='customer')
    payments = relationship('Payment', back_populates='customer')

class Car(Base):
    __tablename__ = 'cars'
    
    car_id = Column(Integer, primary_key=True, autoincrement=True)
    brand = Column(String(250), nullable=False)
    model = Column(String(250), nullable=False)
    date_year = Column(Integer, nullable=False)
    color = Column(String(50), nullable=False)
    statuse = Column(String(50), nullable=False)
    price = Column(Numeric, nullable=False)
    employee_id = Column(Integer, ForeignKey('employee.employee_id', ondelete='CASCADE'), nullable=False)
    
    employee = relationship('Employee', back_populates='cars')
    sales = relationship('Sale', back_populates='car')
    payments = relationship('Payment', back_populates='car')
    promotions = relationship('Promotion', back_populates='car')

class Sale(Base):
    __tablename__ = 'sales'
    
    sale_id = Column(Integer, primary_key=True, autoincrement=True)
    sale_date = Column(DateTime)
    total_amount = Column(Numeric, nullable=False)
    employee_id = Column(Integer, ForeignKey('employee.employee_id', ondelete='CASCADE'), nullable=False)
    customer_id = Column(Integer, ForeignKey('customers.customer_id', ondelete='CASCADE'), nullable=False)
    car_id = Column(Integer, ForeignKey('cars.car_id', ondelete='CASCADE'), nullable=False)
    
    employee = relationship('Employee', back_populates='sales')
    customer = relationship('Customer', back_populates='sales')
    car = relationship('Car', back_populates='sales')

class Payment(Base):
    __tablename__ = 'payment'
    
    payment_id = Column(Integer, primary_key=True, autoincrement=True)
    amount = Column(Numeric, nullable=False)
    payment_method = Column(String, nullable=False)
    payment_date = Column(DateTime)
    customer_id = Column(Integer, ForeignKey('customers.customer_id', ondelete='CASCADE'), nullable=False)
    car_id = Column(Integer, ForeignKey('cars.car_id', ondelete='CASCADE'), nullable=False)
    
    customer = relationship('Customer', back_populates='payments')
    car = relationship('Car', back_populates='payments')

class Promotion(Base):
    __tablename__ = 'promotions'
    
    promotion_id = Column(Integer, primary_key=True, autoincrement=True)
    description = Column(String, nullable=False)
    discount = Column(String(50), nullable=False)
    start_date = Column(DateTime)
    end_date = Column(DateTime)
    employee_id = Column(Integer, ForeignKey('employee.employee_id', ondelete='CASCADE'), nullable=False)
    car_id = Column(Integer, ForeignKey('cars.car_id', ondelete='CASCADE'), nullable=False)
    
    employee = relationship('Employee', back_populates='promotions')
    car = relationship('Car', back_populates='promotions')

# Initialize database with data
def init_db():
    Base.metadata.create_all(engine)
    session = Session()
    
    # Check if data already exists
    if session.query(Employee).count() > 0:
        session.close()
        return
    
    # Insert Employees
    employees_data = [
        ('Mohamed', 'Khaled', 'Sales Manager', '01011112233', '1985-05-10', 110000.00, '2018-01-15'),
        ('Noura', 'Ahmed', 'Accountant', '01155556677', '1990-11-25', 92000.00, '2020-03-20'),
        ('Yousef', 'Mahmoud', 'Maintenance Technician', '01233334455', '1988-03-01', 85000.00, '2017-07-01'),
        ('Mariam', 'Hussein', 'Customer Service', '01588889900', '1995-09-12', 68000.00, '2022-04-10'),
        ('Tarek', 'Elsayed', 'Showroom Supervisor', '01044445566', '1982-12-30', 105000.00, '2015-11-05'),
        ('Mohamed', 'Fouad', 'Data Analyst', '01177778899', '1992-06-18', 85000.00, '2021-09-01'),
        ('Ehab', 'Gamal', 'Digital Marketer', '01299990011', '1997-01-05', 78000.00, '2023-02-28'),
        ('Laila', 'Karim', 'Financial Manager', '01000001122', '1980-02-14', 120000.00, '2014-06-25'),
        ('Hassan', 'Farouk', 'Sales Consultant', '01133344556', '1993-10-21', 85000.00, '2021-05-19'),
        ('Doaa', 'Adel', 'Maintenance Technician', '01255566778', '1987-04-03', 77000.00, '2019-12-01'),
        ('Mohamed', 'Amin', 'Sales Manager', '01599900112', '1984-08-08', 115000.00, '2016-10-10'),
        ('Reem', 'Sabry', 'Customer Service', '01010121314', '1996-03-17', 69000.00, '2023-09-01'),
        ('Emad', 'Shokry', 'Showroom Supervisor', '01141516171', '1981-11-29', 108000.00, '2013-04-04'),
        ('Safaa', 'Galal', 'Accountant', '01261718191', '1994-07-22', 95000.00, '2022-01-20'),
        ('Adel', 'Tawfik', 'Digital Marketer', '01502030405', '1998-05-09', 85000.00, '2024-01-01'),
        ('Mohamed', 'Rady', 'Data Analyst', '01030450607', '1979-12-12', 130000.00, '2012-08-18'),
        ('Zeina', 'Nabil', 'Sales Consultant', '01160780901', '1991-01-28', 89000.00, '2020-11-11'),
        ('Sameh', 'Lotfy', 'Maintenance Technician', '01280910112', '1986-09-06', 76000.00, '2018-06-03'),
        ('Jihan', 'Ayman', 'Customer Service', '01521231415', '1997-04-20', 67000.00, '2024-03-15'),
        ('Wael', 'Essam', 'Sales Manager', '01051617181', '1983-07-07', 85000.00, '2015-02-10'),
        ('Thuraya', 'Taha', 'Accountant', '01181920212', '1993-02-05', 93000.00, '2021-08-05'),
        ('Ahmed', 'Saeed', 'Showroom Supervisor', '01202324252', '1980-10-10', 112000.00, '2011-09-09'),
        ('Fadi', 'Soliman', 'Digital Marketer', '01542627282', '1999-08-26', 79000.00, '2024-05-20'),
        ('Mohamed', 'Yassin', 'Sales Consultant', '01072930313', '1994-05-01', 96000.00, '2022-10-14'),
        ('Hend', 'Ibrahim', 'Financial Manager', '01193233343', '1981-03-24', 125000.00, '2013-12-01')
    ]
    
    for emp in employees_data:
        employee = Employee(
            employee_fname=emp[0], employee_lname=emp[1], position=emp[2],
            phone=emp[3], barith_date=datetime.strptime(emp[4], '%Y-%m-%d'),
            salary=emp[5], hire_date=datetime.strptime(emp[6], '%Y-%m-%d')
        )
        session.add(employee)
    
    session.commit()
    
    # Insert Customers
    customers_data = [
        ('Khaled', 'Mohamed', 11011112233, '12 Pyramids St.', 'Ismailia', 'Ismailia', '01011112233', 'khaled@corp.com', 1),
        ('Ahmed', 'Ali', 11155556677, '3 Horreya St.', 'Cairo', 'Cairo', '01155556677', 'ahmed.ali.a@mail.com', 2),
        ('Yousef', 'Mahmoud', 11233334455, '5 El Nil St.', 'Giza', 'Giza', '01233334455', 'yousef@mail.com', 3),
        ('Mariam', 'Hussein', 11588889900, '8 El Ward St.', 'Mansoura', 'Dakahlia', '01588889900', 'mariam@mail.com', 4),
        ('Tarek', 'Elsayed', 11044445566, '15 Obour St.', 'Cairo', 'Cairo', '01044445566', 'tarek@corp.com', 5),
        ('Noura', 'Fouad', 11177778899, '20 El Salam St.', 'Suez', 'Suez', '01177778899', 'noura@mail.com', 6),
        ('Ahmed', 'Salah', 11299990011, '4 El Basateen St.', 'Alexandria', 'Alexandria', '01299990011', 'ahmed.salah@mail.com', 1),
        ('Laila', 'Karim', 11000001122, '7 El Ferdaous St.', 'Cairo', 'Cairo', '01000001122', 'laila@corp.com', 7),
        ('Hassan', 'Farouk', 11133344556, '10 Al Quds St.', 'Port Said', 'Port Said', '01133344556', 'hassan@mail.com', 8),
        ('Doaa', 'Adel', 11255566778, '18 El Amal St.', 'Assiut', 'Assiut', '01255566778', 'doaa@corp.com', 9),
        ('Mahmoud', 'Amin', 11599900112, '25 El Sinaa St.', 'Fayoum', 'Fayoum', '01599900112', 'mahmoud@mail.com', 10),
        ('Reem', 'Sabry', 11010121314, '33 El Geish St.', 'Qena', 'Qena', '01010121314', 'reem@corp.com', 2),
        ('Ahmed', 'Zaki', 11141516171, '11 Gomhorya St.', 'Cairo', 'Cairo', '01141516171', 'ahmed.zaki@mail.com', 11),
        ('Safaa', 'Galal', 11261718191, '9 El Matar St.', 'Sohag', 'Sohag', '01261718191', 'safaa@mail.com', 12),
        ('Adel', 'Tawfik', 11502030405, '22 El Zohour St.', 'Minya', 'Minya', '01502030405', 'adel@corp.com', 3),
        ('Zeinab', 'Rady', 11030450607, '44 El Wafaa St.', 'Luxor', 'Luxor', '01030450607', 'zeinab@mail.com', 13),
        ('Thuraya', 'Nabil', 11160780901, '55 Shorouk St.', 'Beni Suef', 'Beni Suef', '01160780901', 'thuraya@corp.com', 14),
        ('Sameh', 'Lotfy', 11280910112, '66 El Sekka St.', 'Aswan', 'Aswan', '01280910112', 'sameh@mail.com', 15),
        ('Ahmed', 'Tarek', 11521231415, '70 El Orouba St.', 'Hurghada', 'Red Sea', '01521231415', 'ahmed.tarek@mail.com', 4),
        ('Wael', 'Essam', 11051617181, '77 El Nakheel St.', 'Damietta', 'Damietta', '01051617181', 'wael@corp.com', 16),
        ('Jihan', 'Taha', 11181920212, '80 El Aman St.', 'Kafr El Sheikh', 'Kafr El Sheikh', '01181920212', 'jihan@mail.com', 17),
        ('Fadi', 'Saeed', 11202324252, '90 El Qalaa St.', 'Tanta', 'Gharbia', '01202324252', 'fadi@corp.com', 18),
        ('Ahmed', 'Hossam', 11542627282, '99 El Zumurrud St.', 'Cairo', 'Cairo', '01542627282', 'ahmed.hossam@mail.com', 19),
        ('Hend', 'Yassin', 11072930313, '100 El Andalus St.', 'Shebin El Kom', 'Monufia', '01072930313', 'hend@mail.com', 20),
        ('Ehab', 'Ibrahim', 11193233343, '120 El Khalifah St.', 'Zagazig', 'Sharqia', '01193233343', 'ehab@corp.com', 2)
    ]
    
    for cust in customers_data:
        customer = Customer(
            customer_fname=cust[0], customer_lname=cust[1], national_id=cust[2],
            street=cust[3], city=cust[4], governorate=cust[5],
            phone=cust[6], email=cust[7], employee_id=cust[8]
        )
        session.add(customer)
    
    session.commit()
    
    # Insert Cars
    cars_data = [
        ('Hyundai', 'Elantra', 2022, 'Black', 'Sold', 380000.00, 1),
        ('Mercedes', 'C180', 2020, 'White', 'Available', 450000.00, 2),
        ('Audi', 'A4', 2019, 'Grey', 'Sold', 550000.00, 3),
        ('Mercedes', 'E200', 2021, 'Blue', 'Available', 750000.00, 4),
        ('Cadillac', 'Escalade', 2018, 'Black', 'Sold', 1200000.00, 5),
        ('Ford', 'Focus', 2023, 'Red', 'Available', 350000.00, 6),
        ('Mercedes', 'A200', 2022, 'Red', 'Available', 450000.00, 1),
        ('BMW', '520i', 2017, 'Silver', 'Sold', 420000.00, 7),
        ('Dodge', 'Charger', 2021, 'Orange', 'Available', 450000.00, 8),
        ('Geely', 'Emgrand', 2022, 'Blue', 'Sold', 250000.00, 9),
        ('Honda', 'CRV', 2020, 'White', 'Available', 520000.00, 10),
        ('Infiniti', 'Q50', 2019, 'Grey', 'Sold', 600000.00, 2),
        ('Mercedes', 'GLC', 2023, 'Black', 'Available', 950000.00, 11),
        ('Jaguar', 'F-Type', 2016, 'Red', 'Sold', 800000.00, 12),
        ('Kia', 'Sportage', 2023, 'White', 'Available', 450000.00, 3),
        ('Land Rover', 'Defender', 2022, 'Green', 'Sold', 1800000.00, 13),
        ('Lexus', 'ES 350', 2021, 'Black', 'Available', 1100000.00, 14),
        ('Mazda', '3', 2020, 'Silver', 'Sold', 320000.00, 15),
        ('Nissan', 'Sentra', 2024, 'Blue', 'Available', 410000.00, 4),
        ('Opel', 'Insignia', 2019, 'Black', 'Sold', 450000.00, 16),
        ('Porsche', 'Cayenne', 2018, 'Red', 'Available', 1350000.00, 17),
        ('Renault', 'Megane', 2023, 'White', 'Sold', 390000.00, 18),
        ('Mercedes', 'S500', 2016, 'Silver', 'Available', 1500000.00, 19),
        ('Skoda', 'Octavia', 2020, 'Grey', 'Sold', 480000.00, 20),
        ('Toyota', 'Corolla', 2024, 'Black', 'Available', 400000.00, 2)
    ]
    
    for car_data in cars_data:
        car = Car(
            brand=car_data[0], model=car_data[1], date_year=car_data[2],
            color=car_data[3], statuse=car_data[4], price=car_data[5],
            employee_id=car_data[6]
        )
        session.add(car)
    
    session.commit()
    
    # Insert Sales
    sales_data = [
        ('2024-05-20', 385000.00, 1, 15, 1),
        ('2024-06-15', 450000.00, 2, 2, 7),
        ('2023-11-01', 550000.00, 3, 22, 3),
        ('2024-01-10', 760000.00, 4, 5, 4),
        ('2024-02-28', 1250000.00, 5, 11, 5),
        ('2024-06-15', 355000.00, 6, 7, 6),
        ('2024-04-05', 445000.00, 7, 13, 19),
        ('2023-09-12', 420000.00, 8, 1, 8),
        ('2024-03-17', 450000.00, 9, 24, 9),
        ('2023-10-25', 255000.00, 10, 19, 10),
        ('2024-07-01', 530000.00, 11, 3, 11),
        ('2023-08-08', 610000.00, 12, 17, 12),
        ('2024-06-15', 960000.00, 13, 4, 13),
        ('2024-02-01', 810000.00, 14, 25, 14),
        ('2023-12-19', 450000.00, 15, 12, 15),
        ('2024-05-10', 1850000.00, 16, 10, 16),
        ('2024-01-22', 1120000.00, 17, 20, 17),
        ('2023-10-15', 320000.00, 18, 6, 18),
        ('2024-06-15', 415000.00, 19, 8, 19),
        ('2024-03-01', 450000.00, 20, 14, 20),
        ('2023-11-20', 1360000.00, 2, 23, 21),
        ('2024-05-05', 390000.00, 1, 9, 22),
        ('2024-06-15', 1550000.00, 3, 18, 23),
        ('2023-12-30', 480000.00, 4, 16, 24),
        ('2024-04-18', 400000.00, 5, 21, 25)
    ]
    
    for sale_data in sales_data:
        sale = Sale(
            sale_date=datetime.strptime(sale_data[0], '%Y-%m-%d'),
            total_amount=sale_data[1], employee_id=sale_data[2],
            customer_id=sale_data[3], car_id=sale_data[4]
        )
        session.add(sale)
    
    session.commit()
    
    # Insert Payments
    payments_data = [
        (385000.00, 'Bank Transfer', '2024-05-20', 15, 1),
        (450000.00, 'Cash', '2024-06-15', 2, 7),
        (550000.00, 'Visa', '2023-11-01', 22, 3),
        (760000.00, 'Master Card', '2024-01-10', 5, 4),
        (1250000.00, 'Cheque', '2024-02-28', 11, 5),
        (355000.00, 'Cash', '2024-06-15', 7, 6),
        (445000.00, 'Bank Transfer', '2024-04-05', 13, 19),
        (420000.00, 'Visa', '2023-09-12', 1, 8),
        (450000.00, 'Master Card', '2024-03-17', 24, 9),
        (255000.00, 'Cash', '2023-10-25', 19, 10),
        (530000.00, 'Cheque', '2024-07-01', 3, 11),
        (610000.00, 'Bank Transfer', '2023-08-08', 17, 12),
        (960000.00, 'Visa', '2024-06-15', 4, 13),
        (810000.00, 'Master Card', '2024-02-01', 25, 14),
        (450000.00, 'Cash', '2023-12-19', 12, 15),
        (1850000.00, 'Cheque', '2024-05-10', 10, 16),
        (1120000.00, 'Bank Transfer', '2024-01-22', 20, 17),
        (320000.00, 'Visa', '2023-10-15', 6, 18),
        (415000.00, 'Master Card', '2024-06-15', 8, 19),
        (450000.00, 'Cash', '2024-03-01', 14, 20),
        (1360000.00, 'Cheque', '2023-11-20', 23, 21),
        (390000.00, 'Bank Transfer', '2024-05-05', 9, 22),
        (1550000.00, 'Visa', '2024-06-15', 18, 23),
        (480000.00, 'Master Card', '2023-12-30', 16, 24),
        (450000.00, 'Cash', '2024-04-18', 21, 25)
    ]
    
    for payment_data in payments_data:
        payment = Payment(
            amount=payment_data[0], payment_method=payment_data[1],
            payment_date=datetime.strptime(payment_data[2], '%Y-%m-%d'),
            customer_id=payment_data[3], car_id=payment_data[4]
        )
        session.add(payment)
    
    session.commit()
    
    # Insert Promotions
    promotions_data = [
        ('Holiday Sale', '0.10', '2024-12-01', '2024-12-31', 1, 1),
        ('Spring Clearance', '0.15', '2024-03-01', '2024-03-31', 2, 7),
        ('Year-End Liquidation', '0.25', '2023-11-15', '2023-12-30', 3, 3),
        ('Exclusive Offer', '0.05', '2024-07-20', '2024-08-05', 4, 4),
        ('Black Friday Deal', '0.30', '2024-11-29', '2024-12-02', 5, 5),
        ('Back-to-School', '0.12', '2024-08-15', '2024-09-10', 6, 6),
        ('New Year Kickoff', '0.15', '2025-01-01', '2025-01-31', 1, 19),
        ('Mega Summer Discount', '0.20', '2024-06-01', '2024-07-31', 7, 8),
        ('Graduation Special', '0.15', '2024-05-01', '2024-05-31', 8, 9),
        ('Customer Loyalty', '0.08', '2024-04-10', '2024-05-10', 9, 10),
        ('Father\'s Day Savings', '0.10', '2024-06-10', '2024-06-25', 10, 11),
        ('Weekend Flash Sale', '0.18', '2024-09-06', '2024-09-08', 2, 12),
        ('Winter Getaway Promo', '0.15', '2025-01-01', '2025-02-28', 11, 13),
        ('Limited Time Offer', '0.07', '2024-10-01', '2024-10-15', 12, 14),
        ('Monthly Spotlight', '0.22', '2025-01-01', '2025-01-31', 3, 15),
        ('New Arrival Promotion', '0.11', '2024-03-15', '2024-04-15', 13, 16),
        ('Online Exclusive', '0.09', '2024-04-01', '2024-04-30', 14, 17),
        ('Platinum Member Discount', '0.28', '2024-05-20', '2024-06-20', 15, 18),
        ('Quick Sale Event', '0.13', '2024-07-07', '2024-07-14', 4, 2),
        ('Referral Bonus', '0.15', '2024-09-25', '2024-10-25', 16, 20),
        ('September Savings', '0.06', '2024-09-01', '2024-09-30', 17, 21),
        ('Thank You Discount', '0.20', '2025-01-01', '2025-01-07', 18, 22),
        ('Ultimate Value Deal', '0.14', '2024-10-10', '2024-11-10', 19, 23),
        ('VIP Customer Access', '0.23', '2025-01-01', '2025-01-15', 20, 24),
        ('Warehouse Clearance', '0.35', '2024-08-01', '2024-08-14', 5, 25)
    ]
    
    for promo_data in promotions_data:
        promotion = Promotion(
            description=promo_data[0], discount=promo_data[1],
            start_date=datetime.strptime(promo_data[2], '%Y-%m-%d'),
            end_date=datetime.strptime(promo_data[3], '%Y-%m-%d'),
            employee_id=promo_data[4], car_id=promo_data[5]
        )
        session.add(promotion)
    
    session.commit()
    session.close()
    print("Database initialized successfully!")

# API Routes
@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory('.', path)

@app.route('/api/employees', methods=['GET'])
def get_employees():
    session = Session()
    employees = session.query(Employee).all()
    result = [{
        'id': emp.employee_id,
        'firstName': emp.employee_fname,
        'lastName': emp.employee_lname,
        'position': emp.position,
        'phone': emp.phone,
        'birthDate': emp.barith_date.strftime('%Y-%m-%d') if emp.barith_date else None,
        'salary': float(emp.salary),
        'hireDate': emp.hire_date.strftime('%Y-%m-%d') if emp.hire_date else None
    } for emp in employees]
    session.close()
    return jsonify(result)

@app.route('/api/customers', methods=['GET'])
def get_customers():
    session = Session()
    customers = session.query(Customer).all()
    result = [{
        'id': cust.customer_id,
        'firstName': cust.customer_fname,
        'lastName': cust.customer_lname,
        'nationalId': str(cust.national_id),
        'street': cust.street,
        'city': cust.city,
        'governorate': cust.governorate,
        'phone': cust.phone,
        'email': cust.email,
        'employeeId': cust.employee_id
    } for cust in customers]
    session.close()
    return jsonify(result)

@app.route('/api/cars', methods=['GET'])
def get_cars():
    session = Session()
    cars = session.query(Car).all()
    result = [{
        'id': car.car_id,
        'brand': car.brand,
        'model': car.model,
        'year': car.date_year,
        'color': car.color,
        'status': car.statuse,
        'price': float(car.price),
        'employeeId': car.employee_id
    } for car in cars]
    session.close()
    return jsonify(result)

@app.route('/api/sales', methods=['GET'])
def get_sales():
    session = Session()
    sales = session.query(Sale).all()
    result = [{
        'id': sale.sale_id,
        'date': sale.sale_date.strftime('%Y-%m-%d') if sale.sale_date else None,
        'totalAmount': float(sale.total_amount),
        'employeeId': sale.employee_id,
        'customerId': sale.customer_id,
        'carId': sale.car_id
    } for sale in sales]
    session.close()
    return jsonify(result)

@app.route('/api/payments', methods=['GET'])
def get_payments():
    session = Session()
    payments = session.query(Payment).all()
    result = [{
        'id': payment.payment_id,
        'amount': float(payment.amount),
        'method': payment.payment_method,
        'date': payment.payment_date.strftime('%Y-%m-%d') if payment.payment_date else None,
        'customerId': payment.customer_id,
        'carId': payment.car_id
    } for payment in payments]
    session.close()
    return jsonify(result)

@app.route('/api/promotions', methods=['GET'])
def get_promotions():
    session = Session()
    promotions = session.query(Promotion).all()
    result = [{
        'id': promo.promotion_id,
        'description': promo.description,
        'discount': promo.discount,
        'startDate': promo.start_date.strftime('%Y-%m-%d') if promo.start_date else None,
        'endDate': promo.end_date.strftime('%Y-%m-%d') if promo.end_date else None,
        'employeeId': promo.employee_id,
        'carId': promo.car_id
    } for promo in promotions]
    session.close()
    return jsonify(result)

# ===== CRUD Operations for Employees =====
@app.route('/api/employees', methods=['POST'])
def create_employee():
    session = Session()
    try:
        data = request.json
        employee = Employee(
            employee_fname=data['firstName'],
            employee_lname=data['lastName'],
            position=data['position'],
            phone=data['phone'],
            barith_date=datetime.strptime(data['birthDate'], '%Y-%m-%d') if data.get('birthDate') else None,
            salary=data['salary'],
            hire_date=datetime.strptime(data['hireDate'], '%Y-%m-%d') if data.get('hireDate') else datetime.now()
        )
        session.add(employee)
        session.commit()
        
        result = {
            'id': employee.employee_id,
            'firstName': employee.employee_fname,
            'lastName': employee.employee_lname,
            'position': employee.position,
            'phone': employee.phone,
            'birthDate': employee.barith_date.strftime('%Y-%m-%d') if employee.barith_date else None,
            'salary': float(employee.salary),
            'hireDate': employee.hire_date.strftime('%Y-%m-%d') if employee.hire_date else None
        }
        session.close()
        return jsonify(result), 201
    except Exception as e:
        session.rollback()
        session.close()
        return jsonify({'error': str(e)}), 400

@app.route('/api/employees/<int:id>', methods=['PUT'])
def update_employee(id):
    session = Session()
    try:
        employee = session.query(Employee).filter_by(employee_id=id).first()
        if not employee:
            session.close()
            return jsonify({'error': 'Employee not found'}), 404
        
        data = request.json
        employee.employee_fname = data.get('firstName', employee.employee_fname)
        employee.employee_lname = data.get('lastName', employee.employee_lname)
        employee.position = data.get('position', employee.position)
        employee.phone = data.get('phone', employee.phone)
        employee.salary = data.get('salary', employee.salary)
        
        if data.get('birthDate'):
            employee.barith_date = datetime.strptime(data['birthDate'], '%Y-%m-%d')
        if data.get('hireDate'):
            employee.hire_date = datetime.strptime(data['hireDate'], '%Y-%m-%d')
        
        session.commit()
        
        result = {
            'id': employee.employee_id,
            'firstName': employee.employee_fname,
            'lastName': employee.employee_lname,
            'position': employee.position,
            'phone': employee.phone,
            'birthDate': employee.barith_date.strftime('%Y-%m-%d') if employee.barith_date else None,
            'salary': float(employee.salary),
            'hireDate': employee.hire_date.strftime('%Y-%m-%d') if employee.hire_date else None
        }
        session.close()
        return jsonify(result), 200
    except Exception as e:
        session.rollback()
        session.close()
        return jsonify({'error': str(e)}), 400

@app.route('/api/employees/<int:id>', methods=['DELETE'])
def delete_employee(id):
    session = Session()
    try:
        employee = session.query(Employee).filter_by(employee_id=id).first()
        if not employee:
            session.close()
            return jsonify({'error': 'Employee not found'}), 404
        
        session.delete(employee)
        session.commit()
        session.close()
        return jsonify({'message': 'Employee deleted successfully'}), 200
    except Exception as e:
        session.rollback()
        session.close()
        return jsonify({'error': str(e)}), 400

# ===== CRUD Operations for Customers =====
@app.route('/api/customers', methods=['POST'])
def create_customer():
    session = Session()
    try:
        data = request.json
        customer = Customer(
            customer_fname=data['firstName'],
            customer_lname=data['lastName'],
            national_id=int(data['nationalId']),
            street=data['street'],
            city=data['city'],
            governorate=data['governorate'],
            phone=data['phone'],
            email=data['email'],
            employee_id=data['employeeId']
        )
        session.add(customer)
        session.commit()
        
        result = {
            'id': customer.customer_id,
            'firstName': customer.customer_fname,
            'lastName': customer.customer_lname,
            'nationalId': str(customer.national_id),
            'street': customer.street,
            'city': customer.city,
            'governorate': customer.governorate,
            'phone': customer.phone,
            'email': customer.email,
            'employeeId': customer.employee_id
        }
        session.close()
        return jsonify(result), 201
    except Exception as e:
        session.rollback()
        session.close()
        return jsonify({'error': str(e)}), 400

@app.route('/api/customers/<int:id>', methods=['PUT'])
def update_customer(id):
    session = Session()
    try:
        customer = session.query(Customer).filter_by(customer_id=id).first()
        if not customer:
            session.close()
            return jsonify({'error': 'Customer not found'}), 404
        
        data = request.json
        customer.customer_fname = data.get('firstName', customer.customer_fname)
        customer.customer_lname = data.get('lastName', customer.customer_lname)
        customer.national_id = int(data.get('nationalId', customer.national_id))
        customer.street = data.get('street', customer.street)
        customer.city = data.get('city', customer.city)
        customer.governorate = data.get('governorate', customer.governorate)
        customer.phone = data.get('phone', customer.phone)
        customer.email = data.get('email', customer.email)
        customer.employee_id = data.get('employeeId', customer.employee_id)
        
        session.commit()
        
        result = {
            'id': customer.customer_id,
            'firstName': customer.customer_fname,
            'lastName': customer.customer_lname,
            'nationalId': str(customer.national_id),
            'street': customer.street,
            'city': customer.city,
            'governorate': customer.governorate,
            'phone': customer.phone,
            'email': customer.email,
            'employeeId': customer.employee_id
        }
        session.close()
        return jsonify(result), 200
    except Exception as e:
        session.rollback()
        session.close()
        return jsonify({'error': str(e)}), 400

@app.route('/api/customers/<int:id>', methods=['DELETE'])
def delete_customer(id):
    session = Session()
    try:
        customer = session.query(Customer).filter_by(customer_id=id).first()
        if not customer:
            session.close()
            return jsonify({'error': 'Customer not found'}), 404
        
        session.delete(customer)
        session.commit()
        session.close()
        return jsonify({'message': 'Customer deleted successfully'}), 200
    except Exception as e:
        session.rollback()
        session.close()
        return jsonify({'error': str(e)}), 400

# ===== CRUD Operations for Cars =====
@app.route('/api/cars', methods=['POST'])
def create_car():
    session = Session()
    try:
        data = request.json
        car = Car(
            brand=data['brand'],
            model=data['model'],
            date_year=int(data['year']),
            color=data['color'],
            statuse=data['status'],
            price=float(data['price']),
            employee_id=data['employeeId']
        )
        session.add(car)
        session.commit()
        
        result = {
            'id': car.car_id,
            'brand': car.brand,
            'model': car.model,
            'year': car.date_year,
            'color': car.color,
            'status': car.statuse,
            'price': float(car.price),
            'employeeId': car.employee_id
        }
        session.close()
        return jsonify(result), 201
    except Exception as e:
        session.rollback()
        session.close()
        return jsonify({'error': str(e)}), 400

@app.route('/api/cars/<int:id>', methods=['PUT'])
def update_car(id):
    session = Session()
    try:
        car = session.query(Car).filter_by(car_id=id).first()
        if not car:
            session.close()
            return jsonify({'error': 'Car not found'}), 404
        
        data = request.json
        car.brand = data.get('brand', car.brand)
        car.model = data.get('model', car.model)
        car.date_year = int(data.get('year', car.date_year))
        car.color = data.get('color', car.color)
        car.statuse = data.get('status', car.statuse)
        car.price = float(data.get('price', car.price))
        car.employee_id = data.get('employeeId', car.employee_id)
        
        session.commit()
        
        result = {
            'id': car.car_id,
            'brand': car.brand,
            'model': car.model,
            'year': car.date_year,
            'color': car.color,
            'status': car.statuse,
            'price': float(car.price),
            'employeeId': car.employee_id
        }
        session.close()
        return jsonify(result), 200
    except Exception as e:
        session.rollback()
        session.close()
        return jsonify({'error': str(e)}), 400

@app.route('/api/cars/<int:id>', methods=['DELETE'])
def delete_car(id):
    session = Session()
    try:
        car = session.query(Car).filter_by(car_id=id).first()
        if not car:
            session.close()
            return jsonify({'error': 'Car not found'}), 404
        
        session.delete(car)
        session.commit()
        session.close()
        return jsonify({'message': 'Car deleted successfully'}), 200
    except Exception as e:
        session.rollback()
        session.close()
        return jsonify({'error': str(e)}), 400

# ===== CRUD Operations for Sales =====
@app.route('/api/sales', methods=['POST'])
def create_sale():
    session = Session()
    try:
        data = request.json
        sale = Sale(
            sale_date=datetime.strptime(data['date'], '%Y-%m-%d') if data.get('date') else datetime.now(),
            total_amount=float(data['totalAmount']),
            employee_id=data['employeeId'],
            customer_id=data['customerId'],
            car_id=data['carId']
        )
        session.add(sale)
        session.commit()
        
        result = {
            'id': sale.sale_id,
            'date': sale.sale_date.strftime('%Y-%m-%d') if sale.sale_date else None,
            'totalAmount': float(sale.total_amount),
            'employeeId': sale.employee_id,
            'customerId': sale.customer_id,
            'carId': sale.car_id
        }
        session.close()
        return jsonify(result), 201
    except Exception as e:
        session.rollback()
        session.close()
        return jsonify({'error': str(e)}), 400

@app.route('/api/sales/<int:id>', methods=['PUT'])
def update_sale(id):
    session = Session()
    try:
        sale = session.query(Sale).filter_by(sale_id=id).first()
        if not sale:
            session.close()
            return jsonify({'error': 'Sale not found'}), 404
        
        data = request.json
        if data.get('date'):
            sale.sale_date = datetime.strptime(data['date'], '%Y-%m-%d')
        sale.total_amount = float(data.get('totalAmount', sale.total_amount))
        sale.employee_id = data.get('employeeId', sale.employee_id)
        sale.customer_id = data.get('customerId', sale.customer_id)
        sale.car_id = data.get('carId', sale.car_id)
        
        session.commit()
        
        result = {
            'id': sale.sale_id,
            'date': sale.sale_date.strftime('%Y-%m-%d') if sale.sale_date else None,
            'totalAmount': float(sale.total_amount),
            'employeeId': sale.employee_id,
            'customerId': sale.customer_id,
            'carId': sale.car_id
        }
        session.close()
        return jsonify(result), 200
    except Exception as e:
        session.rollback()
        session.close()
        return jsonify({'error': str(e)}), 400

@app.route('/api/sales/<int:id>', methods=['DELETE'])
def delete_sale(id):
    session = Session()
    try:
        sale = session.query(Sale).filter_by(sale_id=id).first()
        if not sale:
            session.close()
            return jsonify({'error': 'Sale not found'}), 404
        
        session.delete(sale)
        session.commit()
        session.close()
        return jsonify({'message': 'Sale deleted successfully'}), 200
    except Exception as e:
        session.rollback()
        session.close()
        return jsonify({'error': str(e)}), 400

# ===== CRUD Operations for Payments =====
@app.route('/api/payments', methods=['POST'])
def create_payment():
    session = Session()
    try:
        data = request.json
        payment = Payment(
            amount=float(data['amount']),
            payment_method=data['method'],
            payment_date=datetime.strptime(data['date'], '%Y-%m-%d') if data.get('date') else datetime.now(),
            customer_id=data['customerId'],
            car_id=data['carId']
        )
        session.add(payment)
        session.commit()
        
        result = {
            'id': payment.payment_id,
            'amount': float(payment.amount),
            'method': payment.payment_method,
            'date': payment.payment_date.strftime('%Y-%m-%d') if payment.payment_date else None,
            'customerId': payment.customer_id,
            'carId': payment.car_id
        }
        session.close()
        return jsonify(result), 201
    except Exception as e:
        session.rollback()
        session.close()
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    init_db()
    app.run(debug=True, port=5000)
