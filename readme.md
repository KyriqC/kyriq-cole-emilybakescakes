Emily Bakes Cake - Project Prototype (CIS 3343)
This project is a high-fidelity, front-end prototype for the "Emily Bakes Cake" case study. It's built with only HTML, CSS, and JavaScript to simulate a complete web application.

The primary goal of this prototype is to demonstrate a solution to the key business problems outlined in the case study:

Eliminating the paper-based order system.

Reducing lost orders.

Implementing customer and product management.

Providing role-based access for different employees.

🔴 How to Run This Project (IMPORTANT!)
You cannot just double-click the index.html file. This project uses JavaScript fetch() to load components, which is blocked by browser security on file:/// paths.

You must run this on a local server. The easiest way is with the Live Server extension in VS Code.

Open the entire Prototypes/ folder in VS Code.

In the file explorer, right-click on index.html.

Select "Open with Live Server".

Your browser will open to http://127.0.0.1:5500 and the app will work.

🚀 Current Features (What We Have Done)
This prototype is nearly complete and simulates all 18+ required screens and functionalities.

Core Architecture
Component-Based Headers/Footers: The headers and footer are loaded dynamically from the /components/ folder. To change all navigation bars, you only need to edit the files in that folder.

Role-Based Access Control: The login.html page simulates a login for 3 different roles (Admin, Staff, Customer) and redirects to the correct dashboard.

Login State: The app uses localStorage to "remember" if a user is logged in. If you are not logged in, the "Order Now" button correctly redirects you to the login page.

Customer-Facing Features (Public & Customer Roles)
Homepage: Fully custom homepage with an automatic image carousel and project examples.

Create Account: A functional "Create Account" page that simulates user registration.

Customer Dashboard: A landing page for customers to view their order history.

Customer Order Details: Customers can click on a pending order to view its status.

Request Changes/Cancellation: On the details page, customers can (simulated) submit a change request or cancel an order, fulfilling the business rule.

Printable Receipt: The order-confirmation.html page serves as a receipt and has a "Print Receipt" button that opens the browser's print dialog.

Internal Staff/Admin Features (Staff & Admin Roles)
Admin Dashboard: A "control panel" for Emily/James with links to all management functions.

Staff Dashboard: The "Master Order Queue" which replaces the "Pink 'To Be Created' basket".

Full Order Logic (Cakes & Cupcakes): The order forms (order.html, staff-new-order.html) are the most complex part of the app.

Toggles between "Custom Cake" and "Custom Cupcake" options.

Dynamically add/remove tiers for cakes.

can add any decoration or filling to any tier. 

Full Customer Management: The "Manage Customers" tab is fully functional.

View List: staff-manage-customers.html

View Details: staff-customer-details.html

Add New: staff-add-customer.html

Edit Existing: The "Edit" button passes data via the URL to pre-fill the staff-add-customer.html form.

Product & Pricing Management: Admins can view and (simulated) edit the price of products.

Admin Reports:

admin-reports.html: A dashboard for all reports.

admin-sales-report.html: Simulates a weekly sales report for Dan (CPA).

admin-product-report.html: Simulates a "Top Products" report.

admin-marketing.html: Fulfills the "pull up email lists" requirement.

🔑 Simulated Logins
All simulated accounts use the same password: pass123

Admin (Emily/James):

Email: admin@emily.com

Redirects to: admin-dashboard.html

Staff (Baker, Decorator, Sales):

Email: staff@emily.com

Redirects to: staff-dashboard.html

Customer:

Email: customer@emily.com

Redirects to: dashboard.html

📂 Prototype File List (18 Pages)
This is the full list of all HTML pages created for this prototype.

Public-Facing (4 pages):

index.html (Homepage)

login.html (Login)

create-account.html (Create Account)

order-confirmation.html (Receipt Page)

Customer Role (3 pages):

dashboard.html (Customer Dashboard)

order.html (Customer Order Form)

customer-order-details.html (View Order / Request Change)

Staff Role (6 pages):

staff-dashboard.html (Master Order Queue)

staff-new-order.html (Staff Order Form)

staff-order-details.html (Internal View of Order)

staff-manage-customers.html (Customer List Report)

staff-customer-details.html (View Single Customer)

staff-add-customer.html (Add/Edit Customer Form)

Admin Role (5 pages):

admin-dashboard.html (Admin Control Panel)

admin-manage-products.html (Product List Report)

admin-add-edit-product.html (Add/Edit Product Form)

admin-reports.html (Reports Dashboard)

admin-sales-report.html (Weekly Sales Report)

admin-product-report.html (Top Products Report)

admin-marketing.html (Generate Email/Phone Lists)

💡 Best Practices (For the Group)
To avoid breaking the project, please follow these rules:

ALWAYS Use Live Server: Do not open the index.html file directly. Right-click it in VS Code and "Open with Live Server".

Edit Components, Not Pages: If you need to change the navigation menu, DO NOT edit index.html. Edit the four files in the /components/ folder (header-public.html, header-customer.html, etc.).

app.js is the Brain: All new JavaScript functionality should be added to js/app.js and wrapped in a check (e.g., const myButton = document.getElementById('my-button'); if (myButton) { ... }).

Use Our File Structure: Keep all CSS in css/, all JS in js/, all images in images/, and all components in components/.

Use the Cites: When building, use the in-code citations (e.g., ``) to prove your work matches the case study.

📈 Future Improvements (What Could Be Improved)
This prototype is a solid foundation, but here's what we'd do in the next phase:

Password Reset Page: We have a "Create Account" page but no "Forgot Password" page. This is a standard feature that is currently missing.

Corporate Account Logic: We are not fully supporting the rule that "Corporate Customers can have more than one location". Our "Add Customer" form is simple and only allows one address. We would need to expand this.

Dynamic Pricing: The order forms don't actually calculate the total price. The next step would be to use JavaScript to read the selected sizes, fillings, etc., and show the actual 50% deposit amount to the user.

Live Customer Search: The "Search Customer" box on the staff order form is just a placeholder. We could use JavaScript to "search" a simulated customer list and auto-fill the form.

Backend Database: The obvious next step is to replace all simulated functions with real API calls to a backend server and database. The forms don't really save data; they just redirect and show alerts.