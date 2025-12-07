// JavaScript/app.js - ملف كامل مبدل

// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';

// بيانات التطبيق (سيتم تحميلها من الخادم)
const appData = {
    employees: [],
    customers: [],
    cars: [],
    sales: [],
    payments: []
};

// كائن لتخزين حالة التطبيق
const appState = {
    currentTab: 'dashboard',
    currentCarTab: 'all',
    currentModal: null,
    editingRecord: null,
    editingType: null,
    alerts: [],
    dataLoaded: false
};

// تهيئة التطبيق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function () {
    initializeApp();
    setupEventListeners();
    loadInitialData();
});

// تهيئة التطبيق
async function initializeApp() {
    // تعيين التاريخ الحالي
    updateCurrentDate();

    // تحديث سنة حقوق النشر
    document.getElementById('current-year').textContent = new Date().getFullYear();

    // إنشاء الهيكل الأساسي للواجهة
    createModalStructure();

    // إعداد التنقل بين التبويبات
    setupTabNavigation();

    // تحميل البيانات من الخادم
    await loadDataFromAPI();

    // تحميل الإحصائيات
    updateDashboardStats();

    // تحميل البيانات الأولية
    loadDashboardData();
    loadEmployeesTable();
    loadCustomersTable();
    loadCarsTable();
    loadSalesTable();
    loadReportsData();
}

// تحميل البيانات من API
async function loadDataFromAPI() {
    try {
        // تحميل الموظفين
        const employeesResponse = await fetch(`${API_BASE_URL}/employees`);
        appData.employees = await employeesResponse.json();

        // تحميل العملاء
        const customersResponse = await fetch(`${API_BASE_URL}/customers`);
        appData.customers = await customersResponse.json();

        // تحميل السيارات
        const carsResponse = await fetch(`${API_BASE_URL}/cars`);
        appData.cars = await carsResponse.json();

        // تحميل المبيعات
        const salesResponse = await fetch(`${API_BASE_URL}/sales`);
        appData.sales = await salesResponse.json();

        // تحميل المدفوعات
        const paymentsResponse = await fetch(`${API_BASE_URL}/payments`);
        appData.payments = await paymentsResponse.json();

        appState.dataLoaded = true;
        console.log('Data loaded successfully from API');
    } catch (error) {
        console.error('Error loading data from API:', error);
        alert('فشل تحميل البيانات من الخادم. تأكد من تشغيل الخادم على المنفذ 5000');
    }
}


// تحديث التاريخ الحالي
function updateCurrentDate() {
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateElement = document.getElementById('current-date');
    if (dateElement) {
        dateElement.textContent = now.toLocaleDateString('ar-EG', options);
    }
}

// إنشاء هيكل الـ Modals
function createModalStructure() {
    const modalContainer = document.createElement('div');
    modalContainer.id = 'modal-container';
    document.body.appendChild(modalContainer);
}

// إعداد التنقل بين التبويبات
function setupTabNavigation() {
    const tabLinks = document.querySelectorAll('nav ul li a');
    tabLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const tabId = this.getAttribute('data-tab');
            switchTab(tabId);
        });
    });

    // تبويبات السيارات الفرعية
    const carTabs = document.querySelectorAll('#cars-tabs .tab');
    carTabs.forEach(tab => {
        tab.addEventListener('click', function () {
            const carTab = this.getAttribute('data-car-tab');
            switchCarTab(carTab);
        });
    });
}

// تبديل التبويب الرئيسي
function switchTab(tabId) {
    // تحديث حالة التطبيق
    appState.currentTab = tabId;

    // تحديث التبويبات النشطة في التنقل
    document.querySelectorAll('nav ul li a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-tab') === tabId) {
            link.classList.add('active');
        }
    });

    // إخفاء جميع محتويات التبويبات
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });

    // إظهار المحتوى المحدد
    const targetTab = document.getElementById(tabId);
    if (targetTab) {
        targetTab.classList.add('active');

        // تحميل بيانات التبويب إذا لزم الأمر
        switch (tabId) {
            case 'employees':
                loadEmployeesTable();
                break;
            case 'customers':
                loadCustomersTable();
                break;
            case 'cars':
                loadCarsTable(appState.currentCarTab);
                break;
            case 'sales':
                loadSalesTable();
                break;
            case 'reports':
                loadReportsData();
                break;
        }
    }
}

// تبديل تبويبات السيارات الفرعية
function switchCarTab(carTab) {
    appState.currentCarTab = carTab;

    // تحديث التبويبات النشطة
    document.querySelectorAll('#cars-tabs .tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.getAttribute('data-car-tab') === carTab) {
            tab.classList.add('active');
        }
    });

    // تحميل جدول السيارات حسب التبويب
    loadCarsTable(carTab);
}

// تحديث إحصائيات لوحة التحكم
function updateDashboardStats() {
    // تحديث أرقام الإحصائيات
    const employeeCount = appData.employees.length;
    const customerCount = appData.customers.length;
    const carCount = appData.cars.length;
    const saleCount = appData.sales.length;

    // تحديث واجهة المستخدم
    document.querySelectorAll('.stat-number').forEach((el, index) => {
        switch (index) {
            case 0: el.textContent = employeeCount; break;
            case 1: el.textContent = customerCount; break;
            case 2: el.textContent = carCount; break;
            case 3: el.textContent = saleCount; break;
        }
    });

    // حساب إجمالي المبيعات
    const totalSales = appData.sales.reduce((sum, sale) => sum + sale.totalAmount, 0);
    const avgSale = saleCount > 0 ? Math.round(totalSales / saleCount) : 0;

    // تحديث إحصائيات المبيعات
    const totalSalesElement = document.querySelector('.stat-card:nth-child(1) .stat-number');
    const avgSaleElement = document.querySelector('.stat-card:nth-child(2) .stat-number');

    if (totalSalesElement) {
        totalSalesElement.textContent = totalSales.toLocaleString() + ' ج.م';
    }

    if (avgSaleElement) {
        avgSaleElement.textContent = avgSale.toLocaleString() + ' ج.م';
    }
}

// تحميل بيانات لوحة التحكم
function loadDashboardData() {
    loadRecentSales();
    loadAvailableCars();
}

// تحميل أحدث المبيعات
function loadRecentSales() {
    const tbody = document.querySelector('#recent-sales-table tbody');
    if (!tbody) return;

    tbody.innerHTML = '';

    // ترتيب المبيعات حسب التاريخ (من الأحدث للأقدم)
    const recentSales = [...appData.sales]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 5);

    recentSales.forEach(sale => {
        const customer = appData.customers.find(c => c.id === sale.customerId);
        const car = appData.cars.find(c => c.id === sale.carId);

        if (customer && car) {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${sale.id}</td>
                <td>${formatDate(sale.date)}</td>
                <td>${customer.firstName} ${customer.lastName}</td>
                <td>${car.brand} ${car.model} (${car.year})</td>
                <td>${sale.totalAmount.toLocaleString()} ج.م</td>
                <td><span class="badge paid">مكتمل</span></td>
            `;
            tbody.appendChild(row);
        }
    });
}

// تحميل السيارات المتاحة
function loadAvailableCars() {
    const tbody = document.querySelector('#available-cars-table tbody');
    if (!tbody) return;

    tbody.innerHTML = '';

    const availableCars = appData.cars.filter(car => car.status === 'متاحة').slice(0, 5);

    availableCars.forEach(car => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${car.brand}</td>
            <td>${car.model}</td>
            <td>${car.year}</td>
            <td>${car.color}</td>
            <td>${car.price.toLocaleString()} ج.م</td>
            <td><span class="badge available">متاحة</span></td>
        `;
        tbody.appendChild(row);
    });
}

// تحميل جدول الموظفين
function loadEmployeesTable() {
    const tbody = document.querySelector('#employees-table tbody');
    if (!tbody) return;

    tbody.innerHTML = '';

    appData.employees.forEach(employee => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${employee.id}</td>
            <td>${employee.firstName} ${employee.lastName}</td>
            <td>${employee.position}</td>
            <td>${employee.phone}</td>
            <td>${employee.salary.toLocaleString()} ج.م</td>
            <td>${formatDate(employee.hireDate)}</td>
            <td>
                <div class="btn-group">
                    <button class="btn btn-outline btn-small" onclick="editEmployee(${employee.id})">
                        <i class="fas fa-edit"></i> تعديل
                    </button>
                    <button class="btn btn-outline btn-small" onclick="deleteEmployee(${employee.id})">
                        <i class="fas fa-trash"></i> حذف
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// تحميل جدول العملاء
function loadCustomersTable() {
    const tbody = document.querySelector('#customers-table tbody');
    if (!tbody) return;

    tbody.innerHTML = '';

    appData.customers.forEach(customer => {
        const employee = appData.employees.find(e => e.id === customer.employeeId);
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${customer.id}</td>
            <td>${customer.firstName} ${customer.lastName}</td>
            <td>${customer.phone}</td>
            <td>${customer.city}</td>
            <td>${customer.email}</td>
            <td>${customer.nationalId}</td>
            <td>
                <div class="btn-group">
                    <button class="btn btn-outline btn-small" onclick="editCustomer(${customer.id})">
                        <i class="fas fa-edit"></i> تعديل
                    </button>
                    <button class="btn btn-outline btn-small" onclick="deleteCustomer(${customer.id})">
                        <i class="fas fa-trash"></i> حذف
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// تحميل جدول السيارات
function loadCarsTable(filter = 'all') {
    const tbody = document.querySelector('#cars-table tbody');
    if (!tbody) return;

    tbody.innerHTML = '';

    let filteredCars = appData.cars;

    if (filter === 'available') {
        filteredCars = appData.cars.filter(car => car.status === 'متاحة');
    } else if (filter === 'sold') {
        filteredCars = appData.cars.filter(car => car.status === 'مباعة');
    }

    filteredCars.forEach(car => {
        const employee = appData.employees.find(e => e.id === car.employeeId);
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${car.id}</td>
            <td>${car.brand}</td>
            <td>${car.model}</td>
            <td>${car.year}</td>
            <td>${car.color}</td>
            <td><span class="badge ${car.status === 'متاحة' ? 'available' : 'sold'}">${car.status}</span></td>
            <td>${car.price.toLocaleString()} ج.م</td>
            <td>
                <div class="btn-group">
                    <button class="btn btn-outline btn-small" onclick="editCar(${car.id})">
                        <i class="fas fa-edit"></i> تعديل
                    </button>
                    <button class="btn btn-outline btn-small" onclick="deleteCar(${car.id})">
                        <i class="fas fa-trash"></i> حذف
                    </button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}
// تحميل جدول المبيعات
function loadSalesTable() {
    const tbody = document.querySelector('#sales-table tbody');
    if (!tbody) return;

    tbody.innerHTML = '';

    appData.sales.forEach(sale => {
        const customer = appData.customers.find(c => c.id === sale.customerId);
        const car = appData.cars.find(c => c.id === sale.carId);
        const employee = appData.employees.find(e => e.id === sale.employeeId);

        if (customer && car && employee) {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${sale.id}</td>
                <td>${formatDate(sale.date)}</td>
                <td>${customer.firstName} ${customer.lastName}</td>
                <td>${car.brand} ${car.model}</td>
                <td>${employee.firstName} ${employee.lastName}</td>
                <td>${sale.totalAmount.toLocaleString()} ج.م</td>
                <td>
                    <div class="btn-group">
                        <button class="btn btn-outline btn-small" onclick="viewSaleDetails(${sale.id})">
                            <i class="fas fa-eye"></i> تفاصيل
                        </button>
                        <button class="btn btn-outline btn-small" onclick="editSale(${sale.id})">
                            <i class="fas fa-edit"></i> تعديل
                        </button>
                        <button class="btn btn-outline btn-small" onclick="printSaleInvoice(${sale.id})">
                            <i class="fas fa-receipt"></i> فاتورة
                        </button>
                    </div>
                </td>
            `;
            tbody.appendChild(row);
        }
    });
}

// تحميل بيانات التقارير
function loadReportsData() {
    // حساب إحصائيات المبيعات الشهرية
    const monthlySales = calculateMonthlySales();
    updateMonthlySalesReport(monthlySales);

    // تحديث إحصائيات التقارير
    updateReportStats();
}

// حساب المبيعات الشهرية
function calculateMonthlySales() {
    const salesByMonth = {};

    appData.sales.forEach(sale => {
        const date = new Date(sale.date);
        const monthYear = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        const monthName = date.toLocaleDateString('ar-EG', { month: 'long', year: 'numeric' });

        if (!salesByMonth[monthYear]) {
            salesByMonth[monthYear] = {
                month: monthName,
                count: 0,
                total: 0,
                highest: 0
            };
        }

        salesByMonth[monthYear].count++;
        salesByMonth[monthYear].total += sale.totalAmount;

        if (sale.totalAmount > salesByMonth[monthYear].highest) {
            salesByMonth[monthYear].highest = sale.totalAmount;
        }
    });

    // تحويل الكائن إلى مصفوفة وترتيبها حسب الشهر
    return Object.values(salesByMonth).sort((a, b) => {
        const [aYear, aMonth] = a.month.split(' ');
        const [bYear, bMonth] = b.month.split(' ');
        return new Date(bYear, getMonthNumber(bMonth)) - new Date(aYear, getMonthNumber(aMonth));
    });
}

// الحصول على رقم الشهر من الاسم العربي
function getMonthNumber(monthName) {
    const months = {
        'يناير': 0, 'فبراير': 1, 'مارس': 2, 'أبريل': 3,
        'مايو': 4, 'يونيو': 5, 'يوليو': 6, 'أغسطس': 7,
        'سبتمبر': 8, 'أكتوبر': 9, 'نوفمبر': 10, 'ديسمبر': 11
    };
    return months[monthName] || 0;
}

// تحديث تقرير المبيعات الشهرية
function updateMonthlySalesReport(monthlySales) {
    const tbody = document.querySelector('#monthly-sales-report tbody');
    if (!tbody) return;

    tbody.innerHTML = '';

    monthlySales.forEach(month => {
        const avgSale = month.count > 0 ? Math.round(month.total / month.count) : 0;
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${month.month}</td>
            <td>${month.count}</td>
            <td>${month.total.toLocaleString()} ج.م</td>
            <td>${avgSale.toLocaleString()} ج.م</td>
            <td>${month.highest.toLocaleString()} ج.م</td>
        `;
        tbody.appendChild(row);
    });
}

// تحديث إحصائيات التقارير
function updateReportStats() {
    // حساب أكثر الماركات مبيعاً
    const brandSales = {};
    appData.sales.forEach(sale => {
        const car = appData.cars.find(c => c.id === sale.carId);
        if (car) {
            brandSales[car.brand] = (brandSales[car.brand] || 0) + 1;
        }
    });

    const topBrand = Object.entries(brandSales).sort((a, b) => b[1] - a[1])[0];

    // حساب أفضل موظف مبيعات
    const employeeSales = {};
    appData.sales.forEach(sale => {
        employeeSales[sale.employeeId] = (employeeSales[sale.employeeId] || 0) + 1;
    });

    const topEmployeeId = Object.entries(employeeSales).sort((a, b) => b[1] - a[1])[0];
    const topEmployee = topEmployeeId ? appData.employees.find(e => e.id === parseInt(topEmployeeId[0])) : null;

    // حساب طريقة الدفع الأكثر استخداماً
    const paymentMethods = {};
    appData.payments.forEach(payment => {
        paymentMethods[payment.method] = (paymentMethods[payment.method] || 0) + 1;
    });

    const topPaymentMethod = Object.entries(paymentMethods).sort((a, b) => b[1] - a[1])[0];

    // تحديث واجهة المستخدم
    if (topBrand) {
        const brandElement = document.querySelector('.stat-card:nth-child(1) .stat-number');
        if (brandElement) {
            brandElement.textContent = topBrand[0];
            const brandInfo = brandElement.closest('.stat-info');
            if (brandInfo) {
                const pElement = brandInfo.querySelector('p');
                if (pElement) {
                    pElement.textContent = `${topBrand[1]} سيارات مباعة`;
                }
            }
        }
    }

    if (topEmployee) {
        const employeeElement = document.querySelector('.stat-card:nth-child(2) .stat-number');
        if (employeeElement) {
            employeeElement.textContent = `${topEmployee.firstName} ${topEmployee.lastName}`;
            const employeeInfo = employeeElement.closest('.stat-info');
            if (employeeInfo) {
                const pElement = employeeInfo.querySelector('p');
                if (pElement) {
                    pElement.textContent = `${employeeSales[topEmployee.id]} عمليات بيع`;
                }
            }
        }
    }

    if (topPaymentMethod) {
        const paymentElement = document.querySelector('.stat-card:nth-child(3) .stat-number');
        if (paymentElement) {
            paymentElement.textContent = topPaymentMethod[0];
            const paymentInfo = paymentElement.closest('.stat-info');
            if (paymentInfo) {
                const pElement = paymentInfo.querySelector('p');
                if (pElement) {
                    pElement.textContent = `${topPaymentMethod[1]} عمليات دفع`;
                }
            }
        }
    }
}

// إعداد المستمعين للأحداث
function setupEventListeners() {
    // البحث عن الموظفين
    const employeeSearch = document.getElementById('employee-search');
    if (employeeSearch) {
        employeeSearch.addEventListener('input', function () {
            searchTable('employees-table', this.value);
        });
    }

    // البحث عن العملاء
    const customerSearch = document.getElementById('customer-search');
    if (customerSearch) {
        customerSearch.addEventListener('input', function () {
            searchTable('customers-table', this.value);
        });
    }

    // البحث عن السيارات
    const carSearch = document.getElementById('car-search');
    if (carSearch) {
        carSearch.addEventListener('input', function () {
            searchTable('cars-table', this.value);
        });
    }

    // البحث في المبيعات
    const saleSearch = document.getElementById('sale-search');
    if (saleSearch) {
        saleSearch.addEventListener('input', function () {
            searchTable('sales-table', this.value);
        });
    }

    // أزرار الإضافة
    const addEmployeeBtn = document.getElementById('add-employee-btn');
    if (addEmployeeBtn) {
        addEmployeeBtn.addEventListener('click', function () {
            showAddEmployeeModal();
        });
    }

    const addCustomerBtn = document.getElementById('add-customer-btn');
    if (addCustomerBtn) {
        addCustomerBtn.addEventListener('click', function () {
            showAddCustomerModal();
        });
    }

    const addCarBtn = document.getElementById('add-car-btn');
    if (addCarBtn) {
        addCarBtn.addEventListener('click', function () {
            showAddCarModal();
        });
    }

    const addSaleBtn = document.getElementById('add-sale-btn');
    if (addSaleBtn) {
        addSaleBtn.addEventListener('click', function () {
            showAddSaleModal();
        });
    }

    // أزرار العرض الكل
    const viewAllSalesBtn = document.getElementById('view-all-sales');
    if (viewAllSalesBtn) {
        viewAllSalesBtn.addEventListener('click', function () {
            switchTab('sales');
        });
    }

    const viewAllCarsBtn = document.getElementById('view-all-cars');
    if (viewAllCarsBtn) {
        viewAllCarsBtn.addEventListener('click', function () {
            switchTab('cars');
        });
    }

    // الطباعة
    const printBtn = document.getElementById('print-report-btn');
    if (printBtn) {
        printBtn.addEventListener('click', function () {
            window.print();
        });
    }
}

// البحث في الجداول
function searchTable(tableId, searchTerm) {
    const table = document.getElementById(tableId);
    if (!table) return;

    const tbody = table.querySelector('tbody');
    if (!tbody) return;

    const rows = tbody.querySelectorAll('tr');
    const term = searchTerm.toLowerCase().trim();

    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(term) ? '' : 'none';
    });
}

// تحميل البيانات الأولية
function loadInitialData() {
    // لا توجد بيانات إضافية لتحميلها حالياً
}

// تنسيق التاريخ
function formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('ar-EG', options);
}

// === وظائف إدارة الموظفين ===

function showAddEmployeeModal() {
    appState.editingRecord = null;
    appState.editingType = 'employee';

    const modalContent = `
        <div class="modal-header">
            <h3><i class="fas fa-user-plus"></i> إضافة موظف جديد</h3>
            <button class="modal-close">&times;</button>
        </div>
        <div class="modal-body">
            <form id="employee-form">
                <div class="form-row">
                    <div class="form-group">
                        <label for="employee-firstname">الاسم الأول *</label>
                        <input type="text" id="employee-firstname" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label for="employee-lastname">الاسم الأخير *</label>
                        <input type="text" id="employee-lastname" class="form-control" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="employee-position">الوظيفة *</label>
                        <input type="text" id="employee-position" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label for="employee-phone">الهاتف *</label>
                        <input type="tel" id="employee-phone" class="form-control" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="employee-birthdate">تاريخ الميلاد</label>
                        <input type="date" id="employee-birthdate" class="form-control">
                    </div>
                    <div class="form-group">
                        <label for="employee-hiredate">تاريخ التعيين</label>
                        <input type="date" id="employee-hiredate" class="form-control">
                    </div>
                </div>
                <div class="form-group">
                    <label for="employee-salary">الراتب *</label>
                    <input type="number" id="employee-salary" class="form-control" required min="0" step="1000">
                </div>
            </form>
        </div>
        <div class="modal-footer">
            <button class="btn btn-outline" onclick="closeModal()">إلغاء</button>
            <button class="btn btn-primary" onclick="saveEmployee()">حفظ الموظف</button>
        </div>
    `;

    showModal(modalContent);
}

function editEmployee(id) {
    const employee = appData.employees.find(e => e.id === id);
    if (!employee) return;

    appState.editingRecord = employee;
    appState.editingType = 'employee';

    const modalContent = `
        <div class="modal-header">
            <h3><i class="fas fa-user-edit"></i> تعديل بيانات الموظف</h3>
            <button class="modal-close">&times;</button>
        </div>
        <div class="modal-body">
            <form id="employee-form">
                <div class="form-row">
                    <div class="form-group">
                        <label for="employee-firstname">الاسم الأول *</label>
                        <input type="text" id="employee-firstname" class="form-control" value="${employee.firstName}" required>
                    </div>
                    <div class="form-group">
                        <label for="employee-lastname">الاسم الأخير *</label>
                        <input type="text" id="employee-lastname" class="form-control" value="${employee.lastName}" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="employee-position">الوظيفة *</label>
                        <input type="text" id="employee-position" class="form-control" value="${employee.position}" required>
                    </div>
                    <div class="form-group">
                        <label for="employee-phone">الهاتف *</label>
                        <input type="tel" id="employee-phone" class="form-control" value="${employee.phone}" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="employee-birthdate">تاريخ الميلاد</label>
                        <input type="date" id="employee-birthdate" class="form-control" value="${employee.birthDate || ''}">
                    </div>
                    <div class="form-group">
                        <label for="employee-hiredate">تاريخ التعيين</label>
                        <input type="date" id="employee-hiredate" class="form-control" value="${employee.hireDate || ''}">
                    </div>
                </div>
                <div class="form-group">
                    <label for="employee-salary">الراتب *</label>
                        <input type="number" id="employee-salary" class="form-control" value="${employee.salary}" required min="0" step="1000">
                </div>
            </form>
        </div>
        <div class="modal-footer">
            <button class="btn btn-outline" onclick="closeModal()">إلغاء</button>
            <button class="btn btn-primary" onclick="saveEmployee()">حفظ التعديلات</button>
        </div>
    `;

    showModal(modalContent);
}

async function saveEmployee() {
    const form = document.getElementById('employee-form');
    if (!form || !form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const employeeData = {
        firstName: document.getElementById('employee-firstname').value.trim(),
        lastName: document.getElementById('employee-lastname').value.trim(),
        position: document.getElementById('employee-position').value.trim(),
        phone: document.getElementById('employee-phone').value.trim(),
        birthDate: document.getElementById('employee-birthdate').value || null,
        hireDate: document.getElementById('employee-hiredate').value || new Date().toISOString().split('T')[0],
        salary: parseFloat(document.getElementById('employee-salary').value)
    };

    try {
        let response;
        if (appState.editingRecord) {
            // تحديث الموظف الموجود
            response = await fetch(`${API_BASE_URL}/employees/${appState.editingRecord.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(employeeData)
            });
        } else {
            // إضافة موظف جديد
            response = await fetch(`${API_BASE_URL}/employees`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(employeeData)
            });
        }

        if (!response.ok) {
            throw new Error('فشل في حفظ بيانات الموظف');
        }

        const savedEmployee = await response.json();

        // تحديث البيانات المحلية
        if (appState.editingRecord) {
            const index = appData.employees.findIndex(e => e.id === appState.editingRecord.id);
            if (index !== -1) {
                appData.employees[index] = savedEmployee;
            }
            showAlert('تم تحديث بيانات الموظف بنجاح', 'success');
        } else {
            appData.employees.push(savedEmployee);
            showAlert('تم إضافة الموظف الجديد بنجاح', 'success');
        }

        closeModal();
        updateDashboardStats();
        loadEmployeesTable();
    } catch (error) {
        console.error('Error saving employee:', error);
        showAlert('حدث خطأ أثناء حفظ بيانات الموظف', 'error');
    }
}

async function deleteEmployee(id) {
    if (!confirm('هل أنت متأكد من حذف هذا الموظف؟ لا يمكن التراجع عن هذا الإجراء.')) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/employees/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('فشل في حذف الموظف');
        }

        // تحديث البيانات المحلية
        const index = appData.employees.findIndex(e => e.id === id);
        if (index !== -1) {
            appData.employees.splice(index, 1);
            showAlert('تم حذف الموظف بنجاح', 'success');
            updateDashboardStats();
            loadEmployeesTable();
        }
    } catch (error) {
        console.error('Error deleting employee:', error);
        showAlert('حدث خطأ أثناء حذف الموظف', 'error');
    }
}
// === وظائف إدارة العملاء ===

function showAddCustomerModal() {
    appState.editingRecord = null;
    appState.editingType = 'customer';

    const employeesOptions = appData.employees.map(e =>
        `<option value="${e.id}">${e.firstName} ${e.lastName}</option>`
    ).join('');

    const modalContent = `
        <div class="modal-header">
            <h3><i class="fas fa-user-plus"></i> إضافة عميل جديد</h3>
            <button class="modal-close">&times;</button>
        </div>
        <div class="modal-body">
            <form id="customer-form">
                <div class="form-row">
                    <div class="form-group">
                        <label for="customer-firstname">الاسم الأول *</label>
                        <input type="text" id="customer-firstname" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label for="customer-lastname">الاسم الأخير *</label>
                        <input type="text" id="customer-lastname" class="form-control" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="customer-nationalid">رقم البطاقة الوطنية *</label>
                        <input type="text" id="customer-nationalid" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label for="customer-phone">الهاتف *</label>
                        <input type="tel" id="customer-phone" class="form-control" required>
                    </div>
                </div>
                <div class="form-group">
                    <label for="customer-email">البريد الإلكتروني *</label>
                    <input type="email" id="customer-email" class="form-control" required>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="customer-street">الشارع *</label>
                        <input type="text" id="customer-street" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label for="customer-city">المدينة *</label>
                        <input type="text" id="customer-city" class="form-control" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="customer-governorate">المحافظة *</label>
                        <input type="text" id="customer-governorate" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label for="customer-employeeid">الموظف المسؤول *</label>
                        <select id="customer-employeeid" class="form-control" required>
                            <option value="">اختر الموظف المسؤول</option>
                            ${employeesOptions}
                        </select>
                    </div>
                </div>
            </form>
        </div>
        <div class="modal-footer">
            <button class="btn btn-outline" onclick="closeModal()">إلغاء</button>
            <button class="btn btn-primary" onclick="saveCustomer()">حفظ العميل</button>
        </div>
    `;

    showModal(modalContent);
}

function editCustomer(id) {
    const customer = appData.customers.find(c => c.id === id);
    if (!customer) return;

    appState.editingRecord = customer;
    appState.editingType = 'customer';

    const employeesOptions = appData.employees.map(e =>
        `<option value="${e.id}" ${e.id === customer.employeeId ? 'selected' : ''}>${e.firstName} ${e.lastName}</option>`
    ).join('');

    const modalContent = `
        <div class="modal-header">
            <h3><i class="fas fa-user-edit"></i> تعديل بيانات العميل</h3>
            <button class="modal-close">&times;</button>
        </div>
        <div class="modal-body">
            <form id="customer-form">
                <div class="form-row">
                    <div class="form-group">
                        <label for="customer-firstname">الاسم الأول *</label>
                        <input type="text" id="customer-firstname" class="form-control" value="${customer.firstName}" required>
                    </div>
                    <div class="form-group">
                        <label for="customer-lastname">الاسم الأخير *</label>
                        <input type="text" id="customer-lastname" class="form-control" value="${customer.lastName}" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="customer-nationalid">رقم البطاقة الوطنية *</label>
                        <input type="text" id="customer-nationalid" class="form-control" value="${customer.nationalId}" required>
                    </div>
                    <div class="form-group">
                        <label for="customer-phone">الهاتف *</label>
                        <input type="tel" id="customer-phone" class="form-control" value="${customer.phone}" required>
                    </div>
                </div>
                <div class="form-group">
                    <label for="customer-email">البريد الإلكتروني *</label>
                    <input type="email" id="customer-email" class="form-control" value="${customer.email}" required>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="customer-street">الشارع *</label>
                        <input type="text" id="customer-street" class="form-control" value="${customer.street}" required>
                    </div>
                    <div class="form-group">
                        <label for="customer-city">المدينة *</label>
                        <input type="text" id="customer-city" class="form-control" value="${customer.city}" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="customer-governorate">المحافظة *</label>
                        <input type="text" id="customer-governorate" class="form-control" value="${customer.governorate}" required>
                    </div>
                    <div class="form-group">
                        <label for="customer-employeeid">الموظف المسؤول *</label>
                        <select id="customer-employeeid" class="form-control" required>
                            <option value="">اختر الموظف المسؤول</option>
                            ${employeesOptions}
                        </select>
                    </div>
                </div>
            </form>
        </div>
        <div class="modal-footer">
            <button class="btn btn-outline" onclick="closeModal()">إلغاء</button>
            <button class="btn btn-primary" onclick="saveCustomer()">حفظ التعديلات</button>
        </div>
    `;

    showModal(modalContent);
}

async function saveCustomer() {
    const form = document.getElementById('customer-form');
    if (!form || !form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const customerData = {
        firstName: document.getElementById('customer-firstname').value.trim(),
        lastName: document.getElementById('customer-lastname').value.trim(),
        nationalId: document.getElementById('customer-nationalid').value.trim(),
        phone: document.getElementById('customer-phone').value.trim(),
        email: document.getElementById('customer-email').value.trim(),
        street: document.getElementById('customer-street').value.trim(),
        city: document.getElementById('customer-city').value.trim(),
        governorate: document.getElementById('customer-governorate').value.trim(),
        employeeId: parseInt(document.getElementById('customer-employeeid').value)
    };

    try {
        let response;
        if (appState.editingRecord) {
            // تحديث العميل الموجود
            response = await fetch(`${API_BASE_URL}/customers/${appState.editingRecord.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(customerData)
            });
        } else {
            // إضافة عميل جديد
            response = await fetch(`${API_BASE_URL}/customers`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(customerData)
            });
        }

        if (!response.ok) {
            throw new Error('فشل في حفظ بيانات العميل');
        }

        const savedCustomer = await response.json();

        // تحديث البيانات المحلية
        if (appState.editingRecord) {
            const index = appData.customers.findIndex(c => c.id === appState.editingRecord.id);
            if (index !== -1) {
                appData.customers[index] = savedCustomer;
            }
            showAlert('تم تحديث بيانات العميل بنجاح', 'success');
        } else {
            appData.customers.push(savedCustomer);
            showAlert('تم إضافة العميل الجديد بنجاح', 'success');
        }

        closeModal();
        updateDashboardStats();
        loadCustomersTable();
    } catch (error) {
        console.error('Error saving customer:', error);
        showAlert('حدث خطأ أثناء حفظ بيانات العميل', 'error');
    }
}

async function deleteCustomer(id) {
    if (!confirm('هل أنت متأكد من حذف هذا العميل؟ لا يمكن التراجع عن هذا الإجراء.')) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/customers/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('فشل في حذف العميل');
        }

        // تحديث البيانات المحلية
        const index = appData.customers.findIndex(c => c.id === id);
        if (index !== -1) {
            appData.customers.splice(index, 1);
            showAlert('تم حذف العميل بنجاح', 'success');
            updateDashboardStats();
            loadCustomersTable();
        }
    } catch (error) {
        console.error('Error deleting customer:', error);
        showAlert('حدث خطأ أثناء حذف العميل', 'error');
    }
}

// === وظائف إدارة السيارات ===

function showAddCarModal() {
    appState.editingRecord = null;
    appState.editingType = 'car';

    const employeesOptions = appData.employees.map(e =>
        `<option value="${e.id}">${e.firstName} ${e.lastName}</option>`
    ).join('');

    const modalContent = `
        <div class="modal-header">
            <h3><i class="fas fa-car"></i> إضافة سيارة جديدة</h3>
            <button class="modal-close">&times;</button>
        </div>
        <div class="modal-body">
            <form id="car-form">
                <div class="form-row">
                    <div class="form-group">
                        <label for="car-brand">الماركة *</label>
                        <input type="text" id="car-brand" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label for="car-model">الموديل *</label>
                        <input type="text" id="car-model" class="form-control" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="car-year">سنة الصنع *</label>
                        <input type="number" id="car-year" class="form-control" min="2000" max="${new Date().getFullYear() + 1}" required>
                    </div>
                    <div class="form-group">
                        <label for="car-color">اللون *</label>
                        <input type="text" id="car-color" class="form-control" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="car-status">الحالة *</label>
                        <select id="car-status" class="form-control" required>
                            <option value="متاحة">متاحة</option>
                            <option value="مباعة">مباعة</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="car-price">السعر *</label>
                        <input type="number" id="car-price" class="form-control" min="0" step="1000" required>
                    </div>
                </div>
                <div class="form-group">
                    <label for="car-employeeid">الموظف المسؤول *</label>
                    <select id="car-employeeid" class="form-control" required>
                        <option value="">اختر الموظف المسؤول</option>
                        ${employeesOptions}
                    </select>
                </div>
            </form>
        </div>
        <div class="modal-footer">
            <button class="btn btn-outline" onclick="closeModal()">إلغاء</button>
            <button class="btn btn-primary" onclick="saveCar()">حفظ السيارة</button>
        </div>
    `;

    showModal(modalContent);
}

function editCar(id) {
    const car = appData.cars.find(c => c.id === id);
    if (!car) return;

    appState.editingRecord = car;
    appState.editingType = 'car';

    const employeesOptions = appData.employees.map(e =>
        `<option value="${e.id}" ${e.id === car.employeeId ? 'selected' : ''}>${e.firstName} ${e.lastName}</option>`
    ).join('');

    const modalContent = `
        <div class="modal-header">
            <h3><i class="fas fa-car"></i> تعديل بيانات السيارة #${car.id}</h3>
            <button class="modal-close">&times;</button>
        </div>
        <div class="modal-body">
            <form id="car-form">
                <div class="form-row">
                    <div class="form-group">
                        <label for="car-brand">الماركة *</label>
                        <input type="text" id="car-brand" class="form-control" value="${car.brand}" required>
                    </div>
                    <div class="form-group">
                        <label for="car-model">الموديل *</label>
                        <input type="text" id="car-model" class="form-control" value="${car.model}" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="car-year">سنة الصنع *</label>
                        <input type="number" id="car-year" class="form-control" value="${car.year}" min="2000" max="${new Date().getFullYear() + 1}" required>
                    </div>
                    <div class="form-group">
                        <label for="car-color">اللون *</label>
                        <input type="text" id="car-color" class="form-control" value="${car.color}" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="car-status">الحالة *</label>
                        <select id="car-status" class="form-control" required>
                            <option value="متاحة" ${car.status === 'متاحة' ? 'selected' : ''}>متاحة</option>
                            <option value="مباعة" ${car.status === 'مباعة' ? 'selected' : ''}>مباعة</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="car-price">السعر *</label>
                        <input type="number" id="car-price" class="form-control" value="${car.price}" min="0" step="1000" required>
                    </div>
                </div>
                <div class="form-group">
                    <label for="car-employeeid">الموظف المسؤول *</label>
                        <select id="car-employeeid" class="form-control" required>
                        <option value="">اختر الموظف المسؤول</option>
                        ${employeesOptions}
                    </select>
                </div>
            </form>
        </div>
        <div class="modal-footer">
            <button class="btn btn-outline" onclick="closeModal()">إلغاء</button>
            <button class="btn btn-primary" onclick="saveCar()">حفظ التعديلات</button>
        </div>
    `;

    showModal(modalContent);
}

async function saveCar() {
    const form = document.getElementById('car-form');
    if (!form || !form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const carData = {
        brand: document.getElementById('car-brand').value.trim(),
        model: document.getElementById('car-model').value.trim(),
        year: parseInt(document.getElementById('car-year').value),
        color: document.getElementById('car-color').value.trim(),
        status: document.getElementById('car-status').value,
        price: parseFloat(document.getElementById('car-price').value),
        employeeId: parseInt(document.getElementById('car-employeeid').value)
    };

    try {
        let response;
        if (appState.editingRecord) {
            // تحديث السيارة الموجودة
            response = await fetch(`${API_BASE_URL}/cars/${appState.editingRecord.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(carData)
            });
        } else {
            // إضافة سيارة جديدة
            response = await fetch(`${API_BASE_URL}/cars`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(carData)
            });
        }

        if (!response.ok) {
            throw new Error('فشل في حفظ بيانات السيارة');
        }

        const savedCar = await response.json();

        // تحديث البيانات المحلية
        if (appState.editingRecord) {
            const index = appData.cars.findIndex(c => c.id === appState.editingRecord.id);
            if (index !== -1) {
                appData.cars[index] = savedCar;
            }
            showAlert('تم تحديث بيانات السيارة بنجاح', 'success');
        } else {
            appData.cars.push(savedCar);
            showAlert('تم إضافة السيارة الجديدة بنجاح', 'success');
        }

        closeModal();
        updateDashboardStats();
        loadCarsTable(appState.currentCarTab);
        loadAvailableCars();
    } catch (error) {
        console.error('Error saving car:', error);
        showAlert('حدث خطأ أثناء حفظ بيانات السيارة', 'error');
    }
}

async function deleteCar(id) {
    if (!confirm('هل أنت متأكد من حذف هذه السيارة؟ لا يمكن التراجع عن هذا الإجراء.')) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/cars/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('فشل في حذف السيارة');
        }

        // تحديث البيانات المحلية
        const index = appData.cars.findIndex(c => c.id === id);
        if (index !== -1) {
            appData.cars.splice(index, 1);
            showAlert('تم حذف السيارة بنجاح', 'success');
            updateDashboardStats();
            loadCarsTable(appState.currentCarTab);
            loadAvailableCars();
        }
    } catch (error) {
        console.error('Error deleting car:', error);
        showAlert('حدث خطأ أثناء حذف السيارة', 'error');
    }
}
// === وظائف إدارة المبيعات ===

function showAddSaleModal() {
    const customersOptions = appData.customers.map(c =>
        `<option value="${c.id}">${c.firstName} ${c.lastName}</option>`
    ).join('');

    const availableCarsOptions = appData.cars.filter(c => c.status === 'متاحة').map(c =>
        `<option value="${c.id}">${c.brand} ${c.model} (${c.year}) - ${c.price.toLocaleString()} ج.م</option>`
    ).join('');

    const employeesOptions = appData.employees.map(e =>
        `<option value="${e.id}">${e.firstName} ${e.lastName}</option>`
    ).join('');

    const modalContent = `
        <div class="modal-header">
            <h3><i class="fas fa-shopping-cart"></i> تسجيل عملية بيع جديدة</h3>
            <button class="modal-close">&times;</button>
        </div>
        <div class="modal-body">
            <form id="sale-form">
                <div class="form-row">
                    <div class="form-group">
                        <label for="sale-date">تاريخ البيع *</label>
                        <input type="date" id="sale-date" class="form-control" value="${new Date().toISOString().split('T')[0]}" required>
                    </div>
                    <div class="form-group">
                        <label for="sale-customerid">العميل *</label>
                        <select id="sale-customerid" class="form-control" required>
                            <option value="">اختر العميل</option>
                            ${customersOptions}
                        </select>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="sale-carid">السيارة *</label>
                        <select id="sale-carid" class="form-control" required>
                            <option value="">اختر السيارة</option>
                            ${availableCarsOptions}
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="sale-employeeid">الموظف المسؤول *</label>
                        <select id="sale-employeeid" class="form-control" required>
                            <option value="">اختر الموظف المسؤول</option>
                            ${employeesOptions}
                        </select>
                    </div>
                </div>
                <div class="form-group">
                    <label for="sale-amount">المبلغ *</label>
                    <input type="number" id="sale-amount" class="form-control" min="0" step="1000" required>
                </div>
                <div class="form-group">
                    <label for="sale-paymentmethod">طريقة الدفع *</label>
                    <select id="sale-paymentmethod" class="form-control" required>
                        <option value="نقدي">نقدي</option>
                        <option value="تحويل بنكي">تحويل بنكي</option>
                        <option value="فيزا">فيزا</option>
                        <option value="ماستركارد">ماستركارد</option>
                        <option value="شيك">شيك</option>
                    </select>
                </div>
            </form>
        </div>
        <div class="modal-footer">
            <button class="btn btn-outline" onclick="closeModal()">إلغاء</button>
            <button class="btn btn-primary" onclick="saveSale()">تسجيل البيع</button>
        </div>
    `;

    showModal(modalContent);
}

async function saveSale() {
    const form = document.getElementById('sale-form');
    if (!form || !form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const saleData = {
        date: document.getElementById('sale-date').value,
        totalAmount: parseFloat(document.getElementById('sale-amount').value),
        employeeId: parseInt(document.getElementById('sale-employeeid').value),
        customerId: parseInt(document.getElementById('sale-customerid').value),
        carId: parseInt(document.getElementById('sale-carid').value)
    };

    const paymentMethod = document.getElementById('sale-paymentmethod').value;

    try {
        // إضافة عملية البيع
        const saleResponse = await fetch(`${API_BASE_URL}/sales`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(saleData)
        });

        if (!saleResponse.ok) {
            throw new Error('فشل في تسجيل عملية البيع');
        }

        const savedSale = await saleResponse.json();
        appData.sales.push(savedSale);

        // تحديث حالة السيارة إلى "مباعة"
        const carIndex = appData.cars.findIndex(c => c.id === saleData.carId);
        if (carIndex !== -1) {
            const updatedStatus = { ...appData.cars[carIndex], status: 'Sold' };

            const carResponse = await fetch(`${API_BASE_URL}/cars/${saleData.carId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(updatedStatus)
            });

            if (carResponse.ok) {
                const updatedCar = await carResponse.json();
                appData.cars[carIndex] = updatedCar;
            }
        }

        // إضافة بيانات الدفع
        const paymentData = {
            amount: saleData.totalAmount,
            method: paymentMethod,
            date: saleData.date,
            customerId: saleData.customerId,
            carId: saleData.carId
        };

        const paymentResponse = await fetch(`${API_BASE_URL}/payments`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(paymentData)
        });

        if (paymentResponse.ok) {
            const savedPayment = await paymentResponse.json();
            appData.payments.push(savedPayment);
        }

        showAlert('تم تسجيل عملية البيع بنجاح', 'success');
        closeModal();

        // تحديث جميع البيانات
        updateDashboardStats();
        loadSalesTable();
        loadCarsTable(appState.currentCarTab);
        loadRecentSales();
        loadAvailableCars();
    } catch (error) {
        console.error('Error saving sale:', error);
        showAlert('حدث خطأ أثناء تسجيل عملية البيع', 'error');
    }
}

// عرض تفاصيل عملية البيع
function viewSaleDetails(id) {
    const sale = appData.sales.find(s => s.id === id);
    if (!sale) return;

    const customer = appData.customers.find(c => c.id === sale.customerId);
    const car = appData.cars.find(c => c.id === sale.carId);
    const employee = appData.employees.find(e => e.id === sale.employeeId);
    const payment = appData.payments.find(p => p.carId === sale.carId && p.customerId === sale.customerId);

    if (!customer || !car || !employee) return;

    // حساب تاريخ التسليم (يومين بعد البيع)
    const saleDate = new Date(sale.date);
    const deliveryDate = new Date(saleDate);
    deliveryDate.setDate(deliveryDate.getDate() + 2);

    const modalContent = `
        <div class="modal-header">
            <h3><i class="fas fa-file-invoice"></i> تفاصيل عملية البيع #${sale.id}</h3>
            <button class="modal-close">&times;</button>
        </div>
        <div class="modal-body">
            <div style="margin-bottom: 1.5rem; padding: 1rem; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: var(--radius); color: white;">
                <h4 style="margin: 0; display: flex; justify-content: space-between; align-items: center;">
                    <span>فاتورة البيع #${sale.id}</span>
                    <span>${formatDate(sale.date)}</span>
                </h4>
            </div>
            
            <div class="form-row" style="margin-bottom: 1.5rem;">
                <div class="form-group">
                    <label>رقم العملية:</label>
                    <div class="form-control" style="background-color: #f8fafc; font-weight: bold;">${sale.id}</div>
                </div>
                <div class="form-group">
                    <label>تاريخ البيع:</label>
                    <div class="form-control" style="background-color: #f8fafc; font-weight: bold;">${formatDate(sale.date)}</div>
                </div>
            </div>
            
            <div class="form-row" style="margin-bottom: 1.5rem;">
                <div class="form-group">
                    <label>المبلغ الإجمالي:</label>
                    <div class="form-control" style="background-color: #f1f8ff; font-weight: bold; color: var(--primary); font-size: 1.2rem;">
                        ${sale.totalAmount.toLocaleString()} ج.م
                    </div>
                </div>
                <div class="form-group">
                    <label>تاريخ التسليم:</label>
                    <div class="form-control" style="background-color: #f8fafc;">${formatDate(deliveryDate.toISOString().split('T')[0])}</div>
                </div>
            </div>
            
            <div style="margin-bottom: 1.5rem;">
                <h4 style="color: var(--primary); margin-bottom: 1rem; padding-bottom: 0.5rem; border-bottom: 2px solid var(--gray-light);">
                    <i class="fas fa-user"></i> معلومات العميل
                </h4>
                <div class="form-row">
                    <div class="form-group">
                        <label>اسم العميل:</label>
                        <div class="form-control" style="background-color: #f8fafc;">${customer.firstName} ${customer.lastName}</div>
                    </div>
                    <div class="form-group">
                        <label>هاتف العميل:</label>
                        <div class="form-control" style="background-color: #f8fafc;">${customer.phone}</div>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>البريد الإلكتروني:</label>
                        <div class="form-control" style="background-color: #f8fafc;">${customer.email}</div>
                    </div>
                    <div class="form-group">
                        <label>رقم البطاقة:</label>
                        <div class="form-control" style="background-color: #f8fafc;">${customer.nationalId}</div>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>العنوان:</label>
                        <div class="form-control" style="background-color: #f8fafc;">${customer.street}، ${customer.city}، ${customer.governorate}</div>
                    </div>
                </div>
            </div>
            
            <div style="margin-bottom: 1.5rem;">
                <h4 style="color: var(--primary); margin-bottom: 1rem; padding-bottom: 0.5rem; border-bottom: 2px solid var(--gray-light);">
                    <i class="fas fa-car"></i> معلومات السيارة
                </h4>
                <div class="form-row">
                    <div class="form-group">
                        <label>الماركة:</label>
                        <div class="form-control" style="background-color: #f8fafc;">${car.brand}</div>
                    </div>
                    <div class="form-group">
                        <label>الموديل:</label>
                        <div class="form-control" style="background-color: #f8fafc;">${car.model}</div>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>سنة الصنع:</label>
                        <div class="form-control" style="background-color: #f8fafc;">${car.year}</div>
                    </div>
                    <div class="form-group">
                        <label>اللون:</label>
                        <div class="form-control" style="background-color: #f8fafc;">${car.color}</div>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>الحالة:</label>
                        <div class="form-control" style="background-color: #f8fafc;">${car.status}</div>
                    </div>
                    <div class="form-group">
                        <label>السعر الأصلي:</label>
                        <div class="form-control" style="background-color: #f8fafc;">${car.price.toLocaleString()} ج.م</div>
                    </div>
                </div>
            </div>
            
            <div style="margin-bottom: 1.5rem;">
                <h4 style="color: var(--primary); margin-bottom: 1rem; padding-bottom: 0.5rem; border-bottom: 2px solid var(--gray-light);">
                    <i class="fas fa-money-check-alt"></i> معلومات الدفع
                </h4>
                <div class="form-row">
                    <div class="form-group">
                        <label>طريقة الدفع:</label>
                        <div class="form-control" style="background-color: #f8fafc;">${payment ? payment.method : 'غير محدد'}</div>
                    </div>
                    <div class="form-group">
                        <label>تاريخ الدفع:</label>
                        <div class="form-control" style="background-color: #f8fafc;">${payment ? formatDate(payment.date) : 'غير محدد'}</div>
                    </div>
                </div>
            </div>
            
            <div>
                <h4 style="color: var(--primary); margin-bottom: 1rem; padding-bottom: 0.5rem; border-bottom: 2px solid var(--gray-light);">
                    <i class="fas fa-user-tie"></i> معلومات الموظف
                </h4>
                <div class="form-row">
                    <div class="form-group">
                        <label>اسم الموظف:</label>
                        <div class="form-control" style="background-color: #f8fafc;">${employee.firstName} ${employee.lastName}</div>
                    </div>
                    <div class="form-group">
                        <label>الوظيفة:</label>
                        <div class="form-control" style="background-color: #f8fafc;">${employee.position}</div>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label>هاتف الموظف:</label>
                        <div class="form-control" style="background-color: #f8fafc;">${employee.phone}</div>
                    </div>
                    <div class="form-group">
                        <label>تاريخ التعيين:</label>
                        <div class="form-control" style="background-color: #f8fafc;">${formatDate(employee.hireDate)}</div>
                    </div>
                </div>
            </div>
        </div>
        <div class="modal-footer">
            <button class="btn btn-outline" onclick="closeModal()">إغلاق</button>
            <button class="btn btn-primary" onclick="printSaleInvoice(${sale.id})">
                <i class="fas fa-print"></i> طباعة الفاتورة
            </button>
        </div>
    `;

    showModal(modalContent);
}

// طباعة فاتورة البيع
function printSaleInvoice(saleId) {
    const sale = appData.sales.find(s => s.id === saleId);
    if (!sale) return;

    const customer = appData.customers.find(c => c.id === sale.customerId);
    const car = appData.cars.find(c => c.id === sale.carId);
    const employee = appData.employees.find(e => e.id === sale.employeeId);
    const payment = appData.payments.find(p => p.carId === sale.carId && p.customerId === sale.customerId);

    if (!customer || !car || !employee) return;

    // إنشاء نافذة طباعة جديدة
    const printWindow = window.open('', '_blank', 'width=800,height=600');

    // حساب ضريبة القيمة المضافة (14%)
    const vatRate = 0.14;
    const vatAmount = sale.totalAmount * vatRate;
    const amountBeforeVat = sale.totalAmount - vatAmount;

    // حساب تاريخ التسليم
    const saleDate = new Date(sale.date);
    const deliveryDate = new Date(saleDate);
    deliveryDate.setDate(deliveryDate.getDate() + 2);

    printWindow.document.write(`
        <!DOCTYPE html>
        <html lang="ar" dir="rtl">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>فاتورة بيع #${sale.id}</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                    font-family: 'Arial', sans-serif;
                }
                
                body {
                    padding: 20px;
                    background-color: #fff;
                    color: #000;
                    line-height: 1.6;
                }
                
                .invoice-container {
                    max-width: 800px;
                    margin: 0 auto;
                    border: 2px solid #333;
                    padding: 30px;
                }
                
                .header {
                    text-align: center;
                    margin-bottom: 30px;
                    border-bottom: 3px double #333;
                    padding-bottom: 20px;
                }
                
                .header h1 {
                    color: #1e3a8a;
                    margin-bottom: 10px;
                    font-size: 28px;
                }
                
                .header p {
                    color: #666;
                    margin: 5px 0;
                }
                
                .invoice-info {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 30px;
                    padding: 15px;
                    background-color: #f8fafc;
                    border-radius: 5px;
                }
                
                .section {
                    margin-bottom: 25px;
                    padding: 15px;
                    border: 1px solid #ddd;
                    border-radius: 5px;
                }
                
                .section h3 {
                    color: #1e3a8a;
                    margin-bottom: 15px;
                    padding-bottom: 5px;
                    border-bottom: 1px solid #ddd;
                }
                
                .info-row {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 8px;
                    padding: 5px 0;
                }
                
                .info-row:nth-child(even) {
                    background-color: #f8fafc;
                }
                
                .label {
                    font-weight: bold;
                    color: #333;
                    min-width: 150px;
                }
                
                .value {
                    color: #555;
                    flex: 1;
                    text-align: left;
                }
                
                .amount-section {
                    margin-top: 30px;
                    padding: 20px;
                    background-color: #f1f8ff;
                    border-radius: 5px;
                }
                
                .total-row {
                    display: flex;
                    justify-content: space-between;
                    font-size: 18px;
                    font-weight: bold;
                    padding: 10px 0;
                    border-top: 2px solid #1e3a8a;
                    margin-top: 10px;
                }
                
                .signatures {
                    display: flex;
                    justify-content: space-between;
                    margin-top: 50px;
                    padding-top: 20px;
                    border-top: 1px solid #333;
                }
                
                .signature {
                    text-align: center;
                    width: 45%;
                }
                
                .signature-line {
                    border-top: 1px solid #333;
                    margin: 40px 0 5px 0;
                }
                
                .footer {
                    text-align: center;
                    margin-top: 30px;
                    color: #666;
                    font-size: 14px;
                    padding-top: 20px;
                    border-top: 1px solid #ddd;
                }
                
                @media print {
                    body {
                        padding: 0;
                    }
                    
                    .invoice-container {
                        border: none;
                        padding: 0;
                    }
                    
                    .no-print {
                        display: none;
                    }
                }
            </style>
        </head>
        <body>
            <div class="invoice-container">
                <div class="header">
                    <h1>معرض السيارات الإلكتروني</h1>
                    <p>فاتورة بيع سيارة</p>
                    <p>رقم الفاتورة: ${sale.id} | تاريخ الفاتورة: ${formatDate(sale.date)}</p>
                </div>
                
                <div class="invoice-info">
                    <div>
                        <div class="info-row">
                            <span class="label">رقم العملية:</span>
                            <span class="value">${sale.id}</span>
                        </div>
                        <div class="info-row">
                            <span class="label">تاريخ البيع:</span>
                            <span class="value">${formatDate(sale.date)}</span>
                        </div>
                        <div class="info-row">
                            <span class="label">تاريخ التسليم:</span>
                            <span class="value">${formatDate(deliveryDate.toISOString().split('T')[0])}</span>
                        </div>
                    </div>
                </div>
                
                <div class="section">
                    <h3>معلومات العميل</h3>
                    <div class="info-row">
                        <span class="label">الاسم:</span>
                        <span class="value">${customer.firstName} ${customer.lastName}</span>
                    </div>
                    <div class="info-row">
                        <span class="label">الهاتف:</span>
                        <span class="value">${customer.phone}</span>
                    </div>
                    <div class="info-row">
                        <span class="label">البريد الإلكتروني:</span>
                        <span class="value">${customer.email}</span>
                    </div>
                    <div class="info-row">
                        <span class="label">رقم البطاقة:</span>
                        <span class="value">${customer.nationalId}</span>
                    </div>
                    <div class="info-row">
                        <span class="label">العنوان:</span>
                        <span class="value">${customer.street}، ${customer.city}، ${customer.governorate}</span>
                    </div>
                </div>
                
                <div class="section">
                    <h3>معلومات السيارة</h3>
                    <div class="info-row">
                        <span class="label">الماركة:</span>
                        <span class="value">${car.brand}</span>
                    </div>
                    <div class="info-row">
                        <span class="label">الموديل:</span>
                        <span class="value">${car.model}</span>
                    </div>
                    <div class="info-row">
                        <span class="label">سنة الصنع:</span>
                        <span class="value">${car.year}</span>
                    </div>
                    <div class="info-row">
                        <span class="label">اللون:</span>
                        <span class="value">${car.color}</span>
                    </div>
                    <div class="info-row">
                        <span class="label">رقم السيارة:</span>
                        <span class="value">${car.id}</span>
                    </div>
                </div>
                
                <div class="section">
                    <h3>معلومات الدفع</h3>
                    <div class="info-row">
                        <span class="label">طريقة الدفع:</span>
                        <span class="value">${payment ? payment.method : 'غير محدد'}</span>
                    </div>
                    <div class="info-row">
                        <span class="label">تاريخ الدفع:</span>
                        <span class="value">${payment ? formatDate(payment.date) : 'غير محدد'}</span>
                    </div>
                </div>
                
                <div class="amount-section">
                    <h3>تفاصيل المبلغ</h3>
                    <div class="info-row">
                        <span class="label">سعر السيارة:</span>
                        <span class="value">${amountBeforeVat.toLocaleString()} ج.م</span>
                    </div>
                    <div class="info-row">
                        <span class="label">ضريبة القيمة المضافة (14%):</span>
                        <span class="value">${vatAmount.toLocaleString()} ج.م</span>
                    </div>
                    <div class="total-row">
                        <span class="label">المبلغ الإجمالي:</span>
                        <span class="value">${sale.totalAmount.toLocaleString()} ج.م</span>
                    </div>
                </div>
                
                <div class="signatures">
                    <div class="signature">
                        <p>توقيع العميل</p>
                        <div class="signature-line"></div>
                        <p>${customer.firstName} ${customer.lastName}</p>
                    </div>
                    <div class="signature">
                        <p>توقيع الموظف المسؤول</p>
                        <div class="signature-line"></div>
                        <p>${employee.firstName} ${employee.lastName}</p>
                        <p>${employee.position}</p>
                    </div>
                </div>
                
                <div class="footer">
                    <p>شكراً لثقتكم بمعرض السيارات الإلكتروني</p>
                    <p>هاتف: 01234567890 | البريد الإلكتروني: info@carshowroom.com</p>
                    <p>جميع الحقوق محفوظة © ${new Date().getFullYear()}</p>
                    <button class="no-print" onclick="window.print()" style="margin-top: 15px; padding: 10px 20px; background: #1e3a8a; color: white; border: none; border-radius: 5px; cursor: pointer;">
                        طباعة الفاتورة
                    </button>
                </div>
            </div>
            
            <script>
                window.onload = function() {
                    // طباعة تلقائية
                    setTimeout(() => {
                        window.print();
                    }, 500);
                };
                
                window.onafterprint = function() {
                    window.close();
                };
            </script>
        </body>
        </html>
    `);

    printWindow.document.close();
}

// تعديل عملية بيع
function editSale(id) {
    const sale = appData.sales.find(s => s.id === id);
    if (!sale) return;

    appState.editingRecord = sale;
    appState.editingType = 'sale';

    const customersOptions = appData.customers.map(c =>
        `<option value="${c.id}" ${c.id === sale.customerId ? 'selected' : ''}>${c.firstName} ${c.lastName}</option>`
    ).join('');

    const carsOptions = appData.cars.map(c =>
        `<option value="${c.id}" ${c.id === sale.carId ? 'selected' : ''}>${c.brand} ${c.model} (${c.year})</option>`
    ).join('');

    const employeesOptions = appData.employees.map(e =>
        `<option value="${e.id}" ${e.id === sale.employeeId ? 'selected' : ''}>${e.firstName} ${e.lastName}</option>`
    ).join('');

    const modalContent = `
        <div class="modal-header">
            <h3><i class="fas fa-edit"></i> تعديل عملية البيع #${sale.id}</h3>
            <button class="modal-close">&times;</button>
        </div>
        <div class="modal-body">
            <form id="sale-form">
                <div class="form-row">
                    <div class="form-group">
                        <label for="sale-date">تاريخ البيع *</label>
                        <input type="date" id="sale-date" class="form-control" value="${sale.date}" required>
                    </div>
                    <div class="form-group">
                        <label for="sale-amount">المبلغ *</label>
                        <input type="number" id="sale-amount" class="form-control" value="${sale.totalAmount}" min="0" step="1000" required>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="sale-customerid">العميل *</label>
                        <select id="sale-customerid" class="form-control" required>
                            <option value="">اختر العميل</option>
                            ${customersOptions}
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="sale-carid">السيارة *</label>
                        <select id="sale-carid" class="form-control" required>
                            <option value="">اختر السيارة</option>
                            ${carsOptions}
                        </select>
                    </div>
                </div>
                <div class="form-group">
                    <label for="sale-employeeid">الموظف المسؤول *</label>
                    <select id="sale-employeeid" class="form-control" required>
                        <option value="">اختر الموظف المسؤول</option>
                        ${employeesOptions}
                    </select>
                </div>
            </form>
        </div>
        <div class="modal-footer">
            <button class="btn btn-outline" onclick="closeModal()">إلغاء</button>
            <button class="btn btn-primary" onclick="saveSaleEdit()">حفظ التعديلات</button>
        </div>
    `;

    showModal(modalContent);
}

// حفظ عملية بيع (تعديل)
function saveSaleEdit() {
    const form = document.getElementById('sale-form');
    if (!form || !form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const saleData = {
        date: document.getElementById('sale-date').value,
        totalAmount: parseFloat(document.getElementById('sale-amount').value),
        employeeId: parseInt(document.getElementById('sale-employeeid').value),
        customerId: parseInt(document.getElementById('sale-customerid').value),
        carId: parseInt(document.getElementById('sale-carid').value)
    };

    if (appState.editingRecord) {
        // تحديث عملية البيع الموجود
        const index = appData.sales.findIndex(s => s.id === appState.editingRecord.id);
        if (index !== -1) {
            appData.sales[index] = { ...appState.editingRecord, ...saleData };
            showAlert('تم تحديث عملية البيع بنجاح', 'success');
        }

        // تحديث بيانات الدفع المرتبطة
        const paymentIndex = appData.payments.findIndex(p =>
            p.customerId === appState.editingRecord.customerId &&
            p.carId === appState.editingRecord.carId
        );

        if (paymentIndex !== -1) {
            appData.payments[paymentIndex] = {
                ...appData.payments[paymentIndex],
                amount: saleData.totalAmount,
                date: saleData.date
            };
        }
    }

    closeModal();
    updateDashboardStats();
    loadSalesTable();
    loadRecentSales();
}

// تعديل بيانات الدفع
function editPayment(id) {
    const payment = appData.payments.find(p => p.id === id);
    if (!payment) return;

    appState.editingRecord = payment;
    appState.editingType = 'payment';

    const customersOptions = appData.customers.map(c =>
        `<option value="${c.id}" ${c.id === payment.customerId ? 'selected' : ''}>${c.firstName} ${c.lastName}</option>`
    ).join('');

    const carsOptions = appData.cars.map(c =>
        `<option value="${c.id}" ${c.id === payment.carId ? 'selected' : ''}>${c.brand} ${c.model} (${c.year})</option>`
    ).join('');

    const modalContent = `
        <div class="modal-header">
            <h3><i class="fas fa-money-check-alt"></i> تعديل بيانات الدفع #${payment.id}</h3>
            <button class="modal-close">&times;</button>
        </div>
        <div class="modal-body">
            <form id="payment-form">
                <div class="form-row">
                    <div class="form-group">
                        <label for="payment-amount">المبلغ *</label>
                        <input type="number" id="payment-amount" class="form-control" value="${payment.amount}" min="0" step="1000" required>
                    </div>
                    <div class="form-group">
                        <label for="payment-method">طريقة الدفع *</label>
                        <select id="payment-method" class="form-control" required>
                            <option value="نقدي" ${payment.method === 'نقدي' ? 'selected' : ''}>نقدي</option>
                            <option value="تحويل بنكي" ${payment.method === 'تحويل بنكي' ? 'selected' : ''}>تحويل بنكي</option>
                            <option value="فيزا" ${payment.method === 'فيزا' ? 'selected' : ''}>فيزا</option>
                            <option value="ماستركارد" ${payment.method === 'ماستركارد' ? 'selected' : ''}>ماستركارد</option>
                            <option value="شيك" ${payment.method === 'شيك' ? 'selected' : ''}>شيك</option>
                        </select>
                    </div>
                </div>
                <div class="form-row">
                    <div class="form-group">
                        <label for="payment-date">تاريخ الدفع *</label>
                        <input type="date" id="payment-date" class="form-control" value="${payment.date}" required>
                    </div>
                    <div class="form-group">
                        <label for="payment-customerid">العميل *</label>
                        <select id="payment-customerid" class="form-control" required>
                            <option value="">اختر العميل</option>
                            ${customersOptions}
                        </select>
                    </div>
                </div>
                <div class="form-group">
                    <label for="payment-carid">السيارة *</label>
                    <select id="payment-carid" class="form-control" required>
                        <option value="">اختر السيارة</option>
                        ${carsOptions}
                    </select>
                </div>
            </form>
        </div>
        <div class="modal-footer">
            <button class="btn btn-outline" onclick="closeModal()">إلغاء</button>
            <button class="btn btn-primary" onclick="savePayment()">حفظ التعديلات</button>
        </div>
    `;

    showModal(modalContent);
}

// حفظ بيانات الدفع
function savePayment() {
    const form = document.getElementById('payment-form');
    if (!form || !form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const paymentData = {
        amount: parseFloat(document.getElementById('payment-amount').value),
        method: document.getElementById('payment-method').value,
        date: document.getElementById('payment-date').value,
        customerId: parseInt(document.getElementById('payment-customerid').value),
        carId: parseInt(document.getElementById('payment-carid').value)
    };

    if (appState.editingRecord) {
        // تحديث بيانات الدفع الموجود
        const index = appData.payments.findIndex(p => p.id === appState.editingRecord.id);
        if (index !== -1) {
            appData.payments[index] = { ...appState.editingRecord, ...paymentData };
            showAlert('تم تحديث بيانات الدفع بنجاح', 'success');
        }
    }

    closeModal();
}

// === وظائف Modals ===

function showModal(content) {
    const modalContainer = document.getElementById('modal-container');
    if (!modalContainer) return;

    modalContainer.innerHTML = `
        <div class="modal active">
            <div class="modal-content">
                ${content}
            </div>
        </div>
    `;

    // إضافة حدث إغلاق Modal
    const modal = modalContainer.querySelector('.modal');
    const closeBtn = modalContainer.querySelector('.modal-close');

    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    // إغلاق Modal عند النقر خارج المحتوى
    modal.addEventListener('click', function (e) {
        if (e.target === this) {
            closeModal();
        }
    });

    // إغلاق Modal بمفتاح ESC
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modalContainer.querySelector('.modal.active')) {
            closeModal();
        }
    });

    appState.currentModal = modal;
}

function closeModal() {
    const modalContainer = document.getElementById('modal-container');
    if (!modalContainer) return;

    modalContainer.innerHTML = '';
    appState.currentModal = null;
    appState.editingRecord = null;
    appState.editingType = null;

    // إزالة مستمع حدث ESC
    document.removeEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

// === وظائف التنبيهات ===

function showAlert(message, type = 'info') {
    const alertId = 'alert-' + Date.now();
    const alertElement = document.createElement('div');
    alertElement.id = alertId;
    alertElement.className = `alert alert-${type}`;
    alertElement.innerHTML = `
        <i class="fas fa-${getAlertIcon(type)}"></i>
        <span>${message}</span>
        <button class="btn btn-small" onclick="removeAlert('${alertId}')" style="margin-right: auto; padding: 0; background: none; border: none; color: inherit;">
            <i class="fas fa-times"></i>
        </button>
    `;

    // إضافة التنبيه إلى بداية body
    document.body.insertBefore(alertElement, document.body.firstChild);

    // إزالة التنبيه تلقائياً بعد 5 ثواني
    setTimeout(() => {
        removeAlert(alertId);
    }, 5000);

    appState.alerts.push(alertId);
}

function getAlertIcon(type) {
    switch (type) {
        case 'success': return 'check-circle';
        case 'error': return 'exclamation-circle';
        case 'warning': return 'exclamation-triangle';
        default: return 'info-circle';
    }
}

function removeAlert(alertId) {
    const alertElement = document.getElementById(alertId);
    if (alertElement) {
        alertElement.remove();
        appState.alerts = appState.alerts.filter(id => id !== alertId);
    }
}

// === وظائف مساعدة ===

function formatCurrency(amount) {
    return amount.toLocaleString('ar-EG') + ' ج.م';
}

function getStatusBadge(status) {
    switch (status) {
        case 'متاحة': return '<span class="badge available">متاحة</span>';
        case 'مباعة': return '<span class="badge sold">مباعة</span>';
        default: return `<span class="badge">${status}</span>`;
    }
}
