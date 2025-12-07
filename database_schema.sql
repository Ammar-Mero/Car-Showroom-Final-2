create database Car_Showroom_E;
use Car_Showroom_E ;

create table Employee (
Employee_ID int not null primary key identity , 
Employee_FName nvarchar(250) not null , 
Employee_LName nvarchar(250) not null , 
Position nvarchar(200) not null , 
Phone nvarchar (50) not null ,
Barith_Date datetime , 
Salary decimal not null , 
Hire_Date datetime 
);

insert into Employee (Employee_FName,Employee_LName, Position, Phone, Barith_Date, Salary, Hire_Date)
values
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
('Hend', 'Ibrahim', 'Financial Manager', '01193233343', '1981-03-24', 125000.00, '2013-12-01');

select * from [dbo].[Employee] ;

select [Employee_ID],[Employee_FName],[Employee_LName],Position , Phone ,Barith_Date ,
[Salary] ,Hire_Date from [dbo].[Employee] ;


select [Employee_FName],[Employee_LName] , Salary from Employee ;
select max(Salary) as 'highest_Salary' from Employee;
select min(Salary) as 'lowest_Salary' from Employee;
select avg(Salary) as 'average_Salary' from Employee;
select count(Salary) as 'number of salary'from Employee; --<عدد البيانات اللي عندي كلهم >--

select Employee_ID , [Employee_FName],[Employee_LName] , Salary from Employee where Salary > 85000.00;
select Employee_ID , [Employee_FName],[Employee_LName] , Salary from Employee where Salary >= 85000.00;
select Employee_ID , [Employee_FName],[Employee_LName] , Salary from Employee where Salary != 85000.00;
select Employee_ID , [Employee_FName],[Employee_LName] , Salary from Employee where Salary < 85000.00;
select Employee_ID , [Employee_FName],[Employee_LName] , Salary from Employee where Salary <= 85000.00;

select * from [dbo].[Employee] ;

select Employee_ID,[Employee_FName],[Employee_LName] ,Salary ,(Salary * Salary) as 'Multi_Salary' from Employee;
select Employee_ID,[Employee_FName],[Employee_LName] ,Salary ,(Salary + Salary) as 'Sum_Salary' from Employee;
select Employee_ID,[Employee_FName],[Employee_LName] ,Salary ,(Salary - Salary) as 'Sub_Salary' from Employee;
select Employee_ID,[Employee_FName],[Employee_LName] ,Salary ,(Salary / Salary) as 'Div_Salary' from Employee;--< بيطلع النتيجه اللي بتقبل القسمه فقط >--

select * from [dbo].[Employee] ;

select Employee_ID ,[Employee_FName],[Employee_LName],Salary from Employee where Salary = 85000.00;
select Employee_ID ,[Employee_FName],[Employee_LName],Salary,(Salary * Salary) as 'Multi_Salary' from Employee where Salary = 85000.00;
select Employee_ID ,[Employee_FName],[Employee_LName],Salary from Employee where [Employee_FName] ='Mohamed';
select Employee_ID ,[Employee_FName],[Employee_LName],Salary,(Salary * Salary) as 'Multi_Salary' from Employee where [Employee_FName] ='Mohamed';
select Employee_ID ,[Employee_FName],[Employee_LName],Salary,(Salary * Salary) as 'Multi_Salary' from Employee where (Salary * Salary) = 7225000000;
								                       --< * / - >--

select CONCAT (Employee_FName,'  ',Employee_LName) as Full_Name from Employee ; 
select Employee_ID ,Full_Name = 'Ahmed  Ali',Salary from Employee where Salary = 85000.00;


select * from [dbo].[Employee] ;

select * from Employee where Salary between 92000 and 120000 ;
select * from Employee where Salary not between 92000 and 120000;
select * from Employee where Salary between 92000 and 130000 and Employee_ID in (11,22,5) ;
select * from Employee where Salary between 92000 and 130000 and [Employee_FName] in ('Noura','Ahmed');
select * from Employee where Salary not between 92000 and 130000 and [Employee_FName] in ('Ehab','Yousef');

select * from [dbo].[Employee] ;

select * from Employee order by [Employee_FName] ;
select * from Employee order by Salary ;
select * from Employee order by [Employee_FName],[Employee_LName] asc;
select * from Employee order by [Employee_FName] desc;
select * from Employee order by Salary asc;
select * from Employee order by Salary desc;

select [Employee_FName] , Position from Employee order by [Employee_FName] , Position;

--------------------------------------------------------

create table Customers (
Customer_ID int not null primary key identity , 
Customer_FName nvarchar(250) not null , 
Customer_LName nvarchar(250) not null ,
National_ID Bigint not null , 
Street nvarchar(max) not null , 
City nvarchar(max) not null , 
Governorate nvarchar(max) not null , 
Phone nvarchar(30) not null  , 
Email nvarchar(max) not null , 
Employee_ID int not null foreign key (Employee_ID) 
references Employee(Employee_ID)
);

insert into Customers (Customer_FName,Customer_LName, National_ID, Street, City, Governorate, Phone, Email, Employee_ID)
values
('Khaled', 'Mohamed', '11011112233', '12 Pyramids St.', 'Ismailia', 'Ismailia', '01011112233', 'khaled@corp.com', 1),
('Ahmed', 'Ali', '11155556677', '3 Horreya St.', 'Cairo', 'Cairo', '01155556677', 'ahmed.ali.a@mail.com', 2),
('Yousef', 'Mahmoud', '11233334455', '5 El Nil St.', 'Giza', 'Giza', '01233334455', 'yousef@mail.com', 3),
('Mariam', 'Hussein', '11588889900', '8 El Ward St.', 'Mansoura', 'Dakahlia', '01588889900', 'mariam@mail.com', 4),
('Tarek', 'Elsayed', '11044445566', '15 Obour St.', 'Cairo', 'Cairo', '01044445566', 'tarek@corp.com', 5),
('Noura', 'Fouad', '11177778899', '20 El Salam St.', 'Suez', 'Suez', '01177778899', 'noura@mail.com', 6),
('Ahmed', 'Salah', '11299990011', '4 El Basateen St.', 'Alexandria', 'Alexandria', '01299990011', 'ahmed.salah@mail.com', 1),
('Laila', 'Karim', '11000001122', '7 El Ferdaous St.', 'Cairo', 'Cairo', '01000001122', 'laila@corp.com', 7),
('Hassan', 'Farouk', '11133344556', '10 Al Quds St.', 'Port Said', 'Port Said', '01133344556', 'hassan@mail.com', 8),
('Doaa', 'Adel', '11255566778', '18 El Amal St.', 'Assiut', 'Assiut', '01255566778', 'doaa@corp.com', 9),
('Mahmoud', 'Amin', '11599900112', '25 El Sinaa St.', 'Fayoum', 'Fayoum', '01599900112', 'mahmoud@mail.com', 10),
('Reem', 'Sabry', '11010121314', '33 El Geish St.', 'Qena', 'Qena', '01010121314', 'reem@corp.com', 2),
('Ahmed', 'Zaki', '11141516171', '11 Gomhorya St.', 'Cairo', 'Cairo', '01141516171', 'ahmed.zaki@mail.com', 11),
('Safaa', 'Galal', '11261718191', '9 El Matar St.', 'Sohag', 'Sohag', '01261718191', 'safaa@mail.com', 12),
('Adel', 'Tawfik', '11502030405', '22 El Zohour St.', 'Minya', 'Minya', '01502030405', 'adel@corp.com', 3),
('Zeinab', 'Rady', '11030450607', '44 El Wafaa St.', 'Luxor', 'Luxor', '01030450607', 'zeinab@mail.com', 13),
('Thuraya', 'Nabil', '11160780901', '55 Shorouk St.', 'Beni Suef', 'Beni Suef', '01160780901', 'thuraya@corp.com', 14),
('Sameh', 'Lotfy', '11280910112', '66 El Sekka St.', 'Aswan', 'Aswan', '01280910112', 'sameh@mail.com', 15),
('Ahmed', 'Tarek', '11521231415', '70 El Orouba St.', 'Hurghada', 'Red Sea', '01521231415', 'ahmed.tarek@mail.com', 4),
('Wael', 'Essam', '11051617181', '77 El Nakheel St.', 'Damietta', 'Damietta', '01051617181', 'wael@corp.com', 16),
('Jihan', 'Taha', '11181920212', '80 El Aman St.', 'Kafr El Sheikh', 'Kafr El Sheikh', '01181920212', 'jihan@mail.com', 17),
('Fadi', 'Saeed', '11202324252', '90 El Qalaa St.', 'Tanta', 'Gharbia', '01202324252', 'fadi@corp.com', 18),
('Ahmed', 'Hossam', '11542627282', '99 El Zumurrud St.', 'Cairo', 'Cairo', '01542627282', 'ahmed.hossam@mail.com', 19),
('Hend', 'Yassin', '11072930313', '100 El Andalus St.', 'Shebin El Kom', 'Monufia', '01072930313', 'hend@mail.com', 20),
('Ehab', 'Ibrahim', '11193233343', '120 El Khalifah St.', 'Zagazig', 'Sharqia', '01193233343', 'ehab@corp.com', 2);

select Employee.[Employee_FName],Employee.[Employee_LName] , Employee.Phone ,
Customers.[Customer_FName], Customers.[Customer_LName],Customers.Phone from Employee 
inner join Customers on Employee.Employee_ID = Customers.Customer_ID;

select Employee.[Employee_FName],Employee.[Employee_LName] , Employee.Phone ,
Customers.[Customer_FName], Customers.[Customer_LName],Customers.Phone from Employee 
left join Customers on Employee.Employee_ID = Customers.Customer_ID;

select Employee.[Employee_FName],Employee.[Employee_LName] , Employee.Phone ,
Customers.[Customer_FName], Customers.[Customer_LName],Customers.Phone from Employee 
right join Customers on Employee.Employee_ID = Customers.Customer_ID;

select Employee.[Employee_FName],Employee.[Employee_LName] , Employee.Phone ,
Customers.[Customer_FName], Customers.[Customer_LName],Customers.Phone from Employee 
full join Customers on Employee.Employee_ID = Customers.Customer_ID;

select Employee.[Employee_FName] ,Employee.[Employee_LName] , Employee.Phone ,
Customers.[Customer_FName] , Customers.[Customer_LName], Customers.Phone from Employee 
left join Customers on Employee.Employee_ID = Customers.Customer_ID
order by Customers.[Customer_FName],Customers.[Customer_LName] ;

select Employee.[Employee_FName] ,Employee.[Employee_LName] , Employee.Phone ,
Customers.[Customer_FName] , Customers.[Customer_LName], Customers.Phone from Employee 
left join Customers on Employee.Employee_ID = Customers.Customer_ID
order by Customers.[Customer_FName],Customers.[Customer_LName] desc;

select Employee.[Employee_FName] ,Employee.[Employee_LName] , Employee.Phone ,
Customers.[Customer_FName] , Customers.[Customer_LName], Customers.Phone from Employee 
right join Customers on Employee.Employee_ID = Customers.Customer_ID
order by Customers.[Customer_FName],Customers.[Customer_LName] desc;

select Employee.[Employee_FName] ,Employee.[Employee_LName] , Employee.Phone ,
Customers.[Customer_FName] , Customers.[Customer_LName], Customers.Phone from Employee 
full join Customers on Employee.Employee_ID = Customers.Customer_ID
order by Customers.[Customer_FName],Customers.[Customer_LName] desc;

select A.[Customer_FName] AS 'CustomerName1', B.[Customer_FName] AS 'CustomerName2', A.City
from Customers A, Customers B
where A.Customer_ID != B.Customer_ID
AND A.City = B.City
order by A.City;

select City from Customers 
union all
select Governorate from Customers 
order by City ; --< مش شرط نفس الانتتي >--

select count (Customer_ID),City from Customers group by City ;
select count (Customer_ID),City from Customers group by City order by count (Customer_ID) desc;

select * from Customers where City = 'Cairo' and Phone ='01155556677';
select * from Customers where City = 'Suez' and Phone ='01177778899';
select * from Customers where City = 'Cairo' or Phone ='01177778899';

select CONCAT (Customer_FName,'  ',Customer_LName) as Full_Name from Customers ; 

select * from Customers where Customer_FName like 'a%';
select * from Customers where City like 'c_i__';
select * from Customers where City like '%c%';
select * from Customers where Customer_FName like 'd%';
select * from Customers where Customer_FName like 'a%' or Customer_FName like 'm%' ;
select * from Customers where Customer_FName like '%a';
select * from Customers where Customer_FName like 'a%d';
select * from Customers where Customer_FName like '%mo%';
select * from Customers where Customer_FName like 'a__%';
select * from Customers where Customer_FName like '_a%';
select * from Customers where City like 'Giza';

--------------------------------------------------------

create table Cars (
Car_ID int not null primary key identity ,
Brand nvarchar (250) not null ,
Model nvarchar (250) not null ,
Date_Year datetime not null ,
Color nvarchar(50) not null ,
Statuse nvarchar(50) not null ,
Price decimal not null ,
Employee_ID int not null foreign key (Employee_ID) 
references Employee(Employee_ID)
);


insert into Cars (Brand, Model, Date_Year, Color, Statuse, Price, Employee_ID)
values 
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
('Toyota', 'Corolla', 2024, 'Black', 'Available', 400000.00, 2);


select Brand , Model , Price from Cars ;
select max(Price) as 'highest_Salary'  from Cars;
select min(Price) as 'lowest_Salary' from Cars;
select avg(Price) as 'average_Salary' from Cars;
select count(Price) as 'number of Price'from Cars; --<عدد البيانات اللي عندي كلهم >--


select Brand, count(Car_ID) AS 'Number_of_Cars' from Cars group by Brand order by Number_of_Cars DESC;
--<هنا جبت عدد العربيات اللي عندي + البراند بتاعهم وعملتلهم جمع الصفوف التي تحتوي علي نفس القيم في صفوف ملخصه>--
--<  بتجمع الصفوف التي تحتوي على نفس القيم في صفوف ملخصة GROUP BY>--
--<  asc تقوم بترتيب السجلات بترتيب تصاعدي بشكل افتراضي order by>--

select * from Cars where Statuse = 'Available' order by Brand;
--<عرض جميع السيارات المتوفرة للبيع (Available)>--


select Brand, Model, Price from Cars where Price between 500000 and 1000000;
--<عرض السيارات التي يتراوح سعرها بين 500 ألف و 1 مليون جنيه>--

select Brand, Model,Color, Date_Year   from Cars where Color = 'Black'; 
--<البحث عن جميع السيارات ذات اللون الأسود>--

select * from Cars order by Date_Year DESC;
--<ترتيب السيارات حسب سنة الصنع من الأحدث للأقدم.>--


--------------------------------------------------------

create table Sales(
Sale_ID int not null primary key identity , 
Sale_Date datetime , 
Total_Amount decimal not null , 
Employee_ID int not null foreign key (Employee_ID) 
references Employee(Employee_ID),
Customer_ID int not null foreign key (Customer_ID) 
references Customers(Customer_ID),
Car_ID int not null foreign key (Car_ID) 
references Cars(Car_ID)
);
insert into Sales (Sale_Date, Total_Amount, Employee_ID, Customer_ID, Car_ID)
values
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
('2024-04-18', 400000.00, 5, 21, 25);

select SUM(Total_Amount) as Total_Sales from Sales;
--<معرفة إجمالي المبيعات التي تمت (مجموع كل Total_Amount)>--

select Sale_Date, COUNT(Sale_ID) as Sales_Count, SUM(Total_Amount) as Total_Revenue from Sales 
group by Sale_Date order by Sale_Date DESC;
--<معرفة عدد المبيعات وإجمالي المبالغ لكل تاريخ بيع>--

select S.Sale_Date, C.Customer_FName, C.Customer_LName, A.Brand, A.Model, E.Employee_FName from Sales S 
join Customers C on S.Customer_ID = C.Customer_ID join Cars A on S.Car_ID = A.Car_ID join Employee E on S.Employee_ID = E.Employee_ID;
--<هذا هو الأهم: عرض اسم العميل والموظف والسيارة المباعة في كل عملية بيع>--

select * from Sales where Employee_ID = 2;
--<عرض جميع المبيعات التي قام بها الموظف ذو Employee_ID = 2>--


---------------------------------------------

create table Payment (
Payment_ID int not null primary key identity , 
Amount decimal not null , 
Payment_Method nvarchar(max) not null , 
Payment_Date datetime , 
Customer_ID int not null foreign key (Customer_ID) 
references Customers(Customer_ID),
Car_ID int not null foreign key (Car_ID) 
references Cars(Car_ID)
);

insert into Payment (Amount,Payment_Method,Payment_Date,Customer_ID,Car_ID)
values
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
(450000.00, 'Cash', '2024-04-18', 21, 25);

select Payment_Method, COUNT(Payment_ID) as Count_Payments, SUM(Amount) as Total_Amount_Paid from Payment
group by Payment_Method order by Total_Amount_Paid DESC;
--<معرفة المبلغ الإجمالي والعدد لكل طريقة دفع (Cash, Visa, إلخ).>--

select * from Payment where Payment_Method = 'Cash';
--<عرض جميع المدفوعات التي تمت عن طريق "Cash">--

select C.Customer_FName, C.Customer_LName, P.Amount, P.Payment_Date, P.Payment_Method  from Payment P 
join Customers C on P.Customer_ID = C.Customer_ID;
--<عرض المبلغ المدفوع وتاريخه واسم العميل >--



-----------------------------------------------------------

create table Promotions(
Promotion_ID int not null primary key identity , 
Description nvarchar(max) not null , 
Discount nvarchar(50) not null ,
Start_Date datetime ,  
End_Date datetime , 
Employee_ID int not null foreign key (Employee_ID) 
references Employee(Employee_ID),
Car_ID int not null foreign key (Car_ID) 
references Cars(Car_ID)
);

insert into Promotions (Description, Discount, Start_Date, End_Date, Employee_ID,Car_ID)
values 
('Holiday Sale', 0.10, '2024-12-01', '2024-12-31', 1, 1),
('Spring Clearance', 0.15, '2024-03-01', '2024-03-31', 2, 7),
('Year-End Liquidation', 0.25, '2023-11-15', '2023-12-30', 3, 3),
('Exclusive Offer', 0.05, '2024-07-20', '2024-08-05', 4, 4),
('Black Friday Deal', 0.30, '2024-11-29', '2024-12-02', 5, 5),
('Back-to-School', 0.12, '2024-08-15', '2024-09-10', 6, 6),
('New Year Kickoff', 0.15, '2025-01-01', '2025-01-31', 1, 19),
('Mega Summer Discount', 0.20, '2024-06-01', '2024-07-31', 7, 8),
('Graduation Special', 0.15, '2024-05-01', '2024-05-31', 8, 9),
('Customer Loyalty', 0.08, '2024-04-10', '2024-05-10', 9, 10),
('Father''s Day Savings', 0.10, '2024-06-10', '2024-06-25', 10, 11),
('Weekend Flash Sale', 0.18, '2024-09-06', '2024-09-08', 2, 12),
('Winter Getaway Promo', 0.15, '2025-01-01', '2025-02-28', 11, 13),
('Limited Time Offer', 0.07, '2024-10-01', '2024-10-15', 12, 14),
('Monthly Spotlight', 0.22, '2025-01-01', '2025-01-31', 3, 15),
('New Arrival Promotion', 0.11, '2024-03-15', '2024-04-15', 13, 16),
('Online Exclusive', 0.09, '2024-04-01', '2024-04-30', 14, 17),
('Platinum Member Discount', 0.28, '2024-05-20', '2024-06-20', 15, 18),
('Quick Sale Event', 0.13, '2024-07-07', '2024-07-14', 4, 2),
('Referral Bonus', 0.15, '2024-09-25', '2024-10-25', 16, 20),
('September Savings', 0.06, '2024-09-01', '2024-09-30', 17, 21),
('Thank You Discount', 0.20, '2025-01-01', '2025-01-07', 18, 22),
('Ultimate Value Deal', 0.14, '2024-10-10', '2024-11-10', 19, 23),
('VIP Customer Access', 0.23, '2025-01-01', '2025-01-15', 20, 24),
('Warehouse Clearance', 0.35, '2024-08-01', '2024-08-14', 5, 25);


select Description, Discount from Promotions where '2025-01-01' between Start_Date and End_Date;
--<عرض العروض الترويجية النشطة حاليًا (باستخدام تاريخ اليوم 2025-01-01).>--

select * from Promotions where Discount = 0.15;
--<عرض جميع العروض التي خصمها 15%.>--


SELECT A.Brand, A.Model,P.Description, P.Discount FROM Promotions P JOIN Cars A ON P.Car_ID = A.Car_ID;
--<عرض وصف العرض واسم السيارة المرتبطة به.>--


