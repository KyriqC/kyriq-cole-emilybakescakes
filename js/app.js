/* js/app.js - Presentation Ready Version
   - Simulates a robust backend database
   - Handles dynamic report generation
   - Manages new UI components (swatches, stepper, hamburger menu, order form)
*/

// --- SIMULATED DATABASE (The 18 Reports & Employees) ---
const MOCK_DB = {
    reports: {
        // --- Category 1: Production (Back of House) ---
        1: {
            title: "Daily Baking Production Schedule",
            audience: "Bakers (Jonathan)",
            columns: ["Order ID", "Due Time", "Product Type", "Flavor", "Size", "Quantity"],
            data: [
                ["#10055", "06:00 AM", "Cake", "Vanilla", "10-inch", "1"],
                ["#10056", "06:30 AM", "Cupcakes", "Chocolate", "Dozen", "3"],
                ["#10059", "07:00 AM", "Sheet Cake", "Yellow", "Full", "1"],
                ["#10060", "08:00 AM", "Cake", "Red Velvet", "8-inch", "2"]
            ]
        },
        2: {
            title: "Decorator Work Queue",
            audience: "Decorators / Emily",
            columns: ["Order ID", "Customer", "Theme/Style", "Icing", "Special Decor", "Status"],
            data: [
                ["#10055", "A. Smith", "Wedding/Elegant", "Buttercream", "Silk Flowers", "Not Started"],
                ["#10051", "B. Jones", "Jurassic Park", "Choc Ganache", "Plastic T-Rex", "In Progress"],
                ["#10048", "Univ of Houston", "Logo/Corporate", "White Buttercream", "Edible Image", "Baking"]
            ]
        },
        3: {
            title: "Customer Lifetime Summary",
            audience: "Emily / James",
            columns: [
                "Customer Name",
                "Customer Since",
                "Total Orders",
                "Total Spend",
                "Last Order Date",
                "Status"
            ],
            data: [
                ["Loyal Lisa", "03/12/2024", "14", "$1,250.00", "11/20/2025", "Active"],
                ["Occasional Omar", "07/01/2023", "4", "$220.00", "08/15/2024", "At Risk"],
                ["One-Time Tina", "02/10/2023", "1", "$45.00", "02/10/2023", "Lost"]
            ]
        },

        4: {
            title: "Custom Order Specification Card",
            audience: "Decorators",
            columns: ["Order ID", "Writing Color", "Text on Cake", "Filling Layers", "Allergies/Notes"],
            data: [
                ["#10055", "Gold", "Happy Anniversary", "Raspberry Mousse", "NUT ALLERGY"],
                ["#10051", "Red", "Rawr! Happy Birthday", "Lemon Curd", "None"]
            ]
        },
        5: {
            title: "Overdue/At-Risk Order Alert",
            audience: "James / Emily",
            columns: ["Order ID", "Customer Phone", "Due Date/Time", "Current Status", "Assigned Employee"],
            data: [
                ["#10042", "713-555-0101", "TODAY 2:00 PM", "Baking (Late)", "Jonathan"],
                ["#10044", "832-555-0202", "TODAY 4:00 PM", "Pending", "Unassigned"]
            ]
        },

        // --- Category 2: Sales & Customer Service (Front of House) ---
        6: {
            title: "Daily Customer Pickup List",
            audience: "Sales Staff",
            columns: ["Pickup Time", "Customer Name", "Order ID", "Balance Due", "Storage Location"],
            data: [
                ["10:00 AM", "Sarah Connor", "#10039", "$0.00 (Paid)", "Fridge 1"],
                ["12:30 PM", "Rick Grimes", "#10041", "$45.00", "Shelf A"],
                ["02:00 PM", "L. Skywalker", "#10042", "$0.00 (Paid)", "Fridge 2"]
            ]
        },
        7: {
            title: "Product Popularity & Sales Mix",
            audience: "Emily / James",
            columns: [
                "Product Type",
                "Size / Option",
                "Units Sold YTD",
                "% of Orders"
            ],
            data: [
                ["Custom Cake", "8-inch Round", "180", "24%"],
                ["Custom Cake", "10-inch Round", "120", "16%"],
                ["Cupcakes", "Dozen", "320", "30%"],
                ["Sheet Cake", "Half Sheet", "90", "12%"]
            ]
        },

        8: {
            title: "Corporate Account Activity",
            audience: "Emily",
            columns: ["Corporation Name", "Contact Person", "Total Orders YTD", "Last Order Date", "Account Status"],
            data: [
                ["University of Houston", "Catering Dept", "15", "11/15/2025", "Active"],
                ["Shell Oil", "Jane Admin", "8", "10/02/2025", "Active"],
                ["Local Hospital", "Dr. House", "2", "05/12/2025", "Inactive"]
            ]
        },
        9: {
            title: "Preferred Customer Discount Audit",
            audience: "James / Emily",
            columns: ["Customer Name", "Discount Amount", "Approving Manager", "Order ID"],
            data: [
                ["John Doe", "10%", "Emily", "#10030"],
                ["Jane Smith", "10%", "James", "#10035"]
            ]
        },
        10: {
            title: "Customer Contact List (Marketing)",
            audience: "Emily",
            columns: ["Customer Name", "Email", "Phone", "Type", "Opt-in Status"],
            data: [
                ["Alice Wonderland", "alice@ex.com", "555-0100", "Retail", "Yes"],
                ["Bob Builder", "bob@ex.com", "555-0101", "Corporate", "Yes"],
                ["Charlie Brown", "charlie@ex.com", "555-0102", "Retail", "No"]
            ]
        },

        // --- Category 3: Strategic Analysis ---
        11: {
            title: "Flavor & Filling Popularity Trends",
            audience: "Emily",
            columns: ["Flavor Name", "Quantity Sold (90 Days)", "% of Total Sales"],
            data: [
                ["Devil's Food Chocolate", "450", "35%"],
                ["Classic Vanilla", "300", "25%"],
                ["Lemon Doberge", "80", "6%"],
                ["Red Velvet", "120", "10%"]
            ]
        },
        12: {
            title: "Decoration/Theme Trends",
            audience: "Emily",
            columns: ["Decoration Type", "Frequency of Use", "Avg Upsell Price"],
            data: [
                ["Edible Photo", "High", "$15.00"],
                ["Fondant Figures", "Medium", "$45.00"],
                ["Plastic Dinosaurs", "Low", "$5.00"]
            ]
        },
        13: {
            title: "Employee Performance Tracker",
            audience: "James",
            columns: ["Employee Name", "Orders Created", "Errors Associated", "Total Sales Value"],
            data: [
                ["Sales Staff A", "45", "1", "$4,500"],
                ["Sales Staff B", "32", "0", "$3,200"],
                ["Manager James", "12", "0", "$2,100"]
            ]
        },
        14: {
            title: "Customer Retention Analysis",
            audience: "Emily",
            columns: ["Customer Name", "First Order Date", "Last Order Date", "Days Since Last Purchase"],
            data: [
                ["Old Customer Joe", "01/10/2023", "02/15/2023", "600+ (Lost)"],
                ["Loyal Lisa", "03/12/2024", "11/20/2025", "2 (Active)"]
            ]
        },

        // --- Category 4: Financial & Administrative ---
        15: {
            title: "Revenue by Product Category",
            audience: "Dan / Emily",
            columns: ["Category", "Units Sold", "Gross Revenue", "Avg Price per Unit"],
            data: [
                ["Custom Cakes", "150", "$12,500", "$83.33"],
                ["Walk-in Pastries", "500", "$2,500", "$5.00"],
                ["Corporate Catering", "20", "$5,000", "$250.00"]
            ]
        },
        16: {
            title: "Cancellation Reason Log",
            audience: "James / Emily",
            columns: ["Order ID", "Cancellation Date", "Reason Code", "Refund Amount"],
            data: [
                ["#10012", "11/01/2025", "Price too high", "$0.00"],
                ["#10022", "11/05/2025", "Event Cancelled", "$50.00"]
            ]
        },
        17: {
            title: "Sales Tax Liability Report",
            audience: "Dan (CPA)",
            columns: ["Date Range", "Taxable Sales (Retail)", "Non-Taxable (Corp/Resale)", "Tax Collected (8.25%)"],
            data: [
                ["Nov 1 - Nov 7", "$4,000.00", "$1,200.00", "$330.00"],
                ["Nov 8 - Nov 14", "$3,500.00", "$500.00", "$288.75"]
            ]
        },
        18: {
            title: "Surcharge & Customization Revenue",
            audience: "Emily",
            columns: ["Base Cake Revenue", "Customization Fees (Labor)", "Total Revenue"],
            data: [
                ["$8,000.00", "$4,500.00", "$12,500.00"]
            ]
        }
    },

    employees: [
        { id: "E001", name: "Emily", role: "Owner / Head Decorator", status: "Active" },
        { id: "E002", name: "James", role: "Manager / Operations", status: "Active" },
        { id: "E003", name: "Jonathan", role: "Head Baker", status: "Active" },
        { id: "E004", name: "Daniel", role: "Production Support / Prep", status: "Active" },
        { id: "E005", name: "Mauricio", role: "Sales Lead", status: "Active" }
    ]
};

// --- MAIN APPLICATION LOGIC ---
document.addEventListener("DOMContentLoaded", () => {

    // 1. Load Common Components (Header/Footer)
    const loadComponent = (id, url) => {
        const el = document.getElementById(id);
        if (el) {
            fetch('components/' + url)
                .then(res => res.text())
                .then(html => {
                    el.innerHTML = html;
                    initNavLogic(); // Start nav logic after loading
                })
                .catch(err => console.error("Error loading component:", err));
        }
    };

    loadComponent('header-public-placeholder', 'header-public.html');
    loadComponent('header-customer-placeholder', 'header-customer.html');
    loadComponent('header-staff-placeholder', 'header-staff.html');
    loadComponent('header-admin-placeholder', 'header-admin.html');
    loadComponent('footer-placeholder', 'footer.html');

    // 2. Navigation Logic (Hamburger & Dropdowns)
    function initNavLogic() {
        const toggle = document.querySelector('.menu-toggle');
        const nav = document.querySelector('.nav-menu');
        
        if (toggle && nav) {
            const newToggle = toggle.cloneNode(true);
            toggle.parentNode.replaceChild(newToggle, toggle);
            newToggle.addEventListener('click', () => {
                nav.classList.toggle('active');
            });
        }

        const dropdowns = document.querySelectorAll('.dropdown');
        dropdowns.forEach(d => {
            d.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    d.classList.toggle('active');
                }
            });
        });
    }

    // 3. Dynamic Report Viewer Logic (admin-view-report.html)
    const reportContainer = document.getElementById('dynamic-report-content');
    if (reportContainer) {
        const params = new URLSearchParams(window.location.search);
        const reportId = params.get('id');
        const report = MOCK_DB.reports[reportId];

        if (report) {
            let thHtml = report.columns.map(col => `<th>${col}</th>`).join('');
            let trHtml = report.data.map(row => {
                return `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`;
            }).join('');

            reportContainer.innerHTML = `
                <div class="report-header-print">
                    <img src="images/elogo.png" style="height:50px;">
                    <h2>${report.title}</h2>
                    <p>Generated: ${new Date().toLocaleDateString()}</p>
                </div>
                <h2 class="no-print" style="color: var(--primary-color); border-bottom: 2px solid var(--primary-color); padding-bottom: 10px;">
                    ${report.title}
                </h2>
                <div style="background: #f9f9f9; padding: 15px; border-radius: 5px; margin-bottom: 20px;">
                    <p><strong>Target Audience:</strong> ${report.audience}</p>
                    <p style="font-size: 0.9rem; color: #666;">This report replaces manual tracking processes.</p>
                </div>
                <table class="report-table">
                    <thead><tr>${thHtml}</tr></thead>
                    <tbody>${trHtml}</tbody>
                </table>
            `;
        } else {
            reportContainer.innerHTML = `<div class="card"><p>Report data not found for ID: ${reportId}. Please select a report from the list.</p></div>`;
        }
    }

    // 4. Login Logic ("Remember Me" & Role Redirects)
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        const emailInput = document.getElementById('email');
        const rememberCheck = document.getElementById('remember-me');

        if (localStorage.getItem('rememberedEmail')) {
            emailInput.value = localStorage.getItem('rememberedEmail');
            if (rememberCheck) rememberCheck.checked = true;
        }

        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = emailInput.value;

            if (rememberCheck && rememberCheck.checked) {
                localStorage.setItem('rememberedEmail', email);
            } else {
                localStorage.removeItem('rememberedEmail');
            }

            localStorage.setItem('isLoggedIn', 'true');

            if (email.includes('admin')) {
                window.location.href = "admin-dashboard.html";
            } else if (email.includes('staff')) {
                window.location.href = "staff-dashboard.html";
            } else {
                window.location.href = "dashboard.html"; // Customer
            }
        });
    }

    // 5. Visual Swatches Logic (color pickers)
    const swatches = document.querySelectorAll('.color-swatch');
    const colorInput = document.getElementById('writing-color-input'); 
    
    if (swatches.length > 0) {
        swatches.forEach(swatch => {
            swatch.addEventListener('click', function() {
                swatches.forEach(s => s.classList.remove('selected'));
                this.classList.add('selected');
                
                if (colorInput) {
                    colorInput.value = this.dataset.color;
                }
            });
        });
    }

    // 6. Print Button Logic
    const printBtn = document.getElementById('print-btn');
    if (printBtn) {
        printBtn.addEventListener('click', () => {
            window.print();
        });
    }

    // 7. Manage Employees Table Loader
    const empTable = document.getElementById('employee-table-body');
    if (empTable) {
        empTable.innerHTML = MOCK_DB.employees.map(emp => `
            <tr>
                <td><strong>${emp.id}</strong></td>
                <td>${emp.name}</td>
                <td>${emp.role}</td>
                <td><span style="color:green; font-weight:bold;">${emp.status}</span></td>
                <td>
                    <button class="btn-secondary" style="padding:5px 15px; font-size:0.8rem;">Edit</button>
                </td>
            </tr>
        `).join('');
    }

    // 8. Logout Logic
    const links = document.querySelectorAll('a');
    links.forEach(link => {
        if (link.textContent.toLowerCase().includes('logout')) {
            link.addEventListener('click', () => {
                localStorage.removeItem('isLoggedIn');
            });
        }
    });

    // 9. Enforce 48-Hour Advance Notice for datetime-local inputs
    const dateInputs = document.querySelectorAll('input[type="datetime-local"]');
    if (dateInputs.length > 0) {
        const now = new Date();
        now.setDate(now.getDate() + 2); // +48 hours
        now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
        const minDate = now.toISOString().slice(0, 16);

        dateInputs.forEach(input => {
            input.min = minDate;
            input.addEventListener('change', function() {
                if (this.value < minDate) {
                    alert("Per bakery policy, custom orders require at least 48 hours notice. Please select a later date.");
                    this.value = "";
                }
            });
        });
    }

    // 10. Simulate Add Employee submit
    const addEmployeeForm = document.getElementById('add-employee-form');
    if (addEmployeeForm) {
        addEmployeeForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("New employee successfully added/updated! (Simulated Save)");
            window.location.href = "admin-manage-employees.html";
        });
    }

    // --- 11. ORDER PAGE LOGIC: Product Type, Tiers, and Filling Rules ---

    const productTypeSelect = document.getElementById("product-type");
    const cakeOptionsSection = document.getElementById("cake-options-section");
    const cupcakeOptionsSection = document.getElementById("cupcake-options-section");

    // Show/hide cake vs cupcake sections (works for customer, staff, and admin order pages)
    if (productTypeSelect && cakeOptionsSection && cupcakeOptionsSection) {
        const updateProductSections = () => {
            const value = productTypeSelect.value;

            if (value === "cake") {
                // show cake
                cakeOptionsSection.style.display = "block";
                cakeOptionsSection.classList.remove("hidden-section");

                // hide cupcakes
                cupcakeOptionsSection.style.display = "none";
                cupcakeOptionsSection.classList.add("hidden-section");
            } else if (value === "cupcake") {
                // show cupcakes
                cupcakeOptionsSection.style.display = "block";
                cupcakeOptionsSection.classList.remove("hidden-section");

                // hide cake
                cakeOptionsSection.style.display = "none";
                cakeOptionsSection.classList.add("hidden-section");
            } else {
                // hide both if nothing selected yet
                cakeOptionsSection.style.display = "none";
                cupcakeOptionsSection.style.display = "none";
                cakeOptionsSection.classList.add("hidden-section");
                cupcakeOptionsSection.classList.add("hidden-section");
            }
        };

        updateProductSections(); // run once on load
        productTypeSelect.addEventListener("change", updateProductSections);
    }

    // Enforce "two layers of the same filling" per tier (only relevant on pages that have cake tiers)
    function wireFillingValidationForTier(tierNumber) {
        const filling1 = document.getElementById(`tier-${tierNumber}-filling-1`);
        const filling2 = document.getElementById(`tier-${tierNumber}-filling-2`);

        if (!filling1 || !filling2) return;

        filling2.addEventListener("change", () => {
            if (
                filling2.value !== "none" &&
                filling1.value !== "none" &&
                filling2.value !== filling1.value
            ) {
                alert("If you use two filling layers, both layers must be the same filling.");
                filling2.value = filling1.value;
            }
        });
    }

    // Tier add/remove logic for cakes (customer order page)
    const tierContainer = document.getElementById("tier-container");
    const addTierBtn = document.getElementById("add-tier-btn");
    const baseTier = document.getElementById("tier-1");

    if (tierContainer && addTierBtn && baseTier) {
        let tierCount = 1;
        const maxTiers = 3; // prototype supports up to 3 tiers

        // validation for Tier 1
        wireFillingValidationForTier(1);

        addTierBtn.addEventListener("click", () => {
            if (tierCount >= maxTiers) {
                alert(`For this prototype, we support up to ${maxTiers} tiers.`);
                return;
            }

            const newTierNumber = tierCount + 1;
            const newCard = baseTier.cloneNode(true);

            // Update heading
            const titleEl = newCard.querySelector(".tier-title");
            if (titleEl) {
                titleEl.textContent = `Tier ${newTierNumber}`;
            }

            // Update IDs and labels
            newCard.id = `tier-${newTierNumber}`;

            newCard.querySelectorAll("[id]").forEach(el => {
                if (el.id.startsWith("tier-1-")) {
                    el.id = el.id.replace("tier-1-", `tier-${newTierNumber}-`);
                }
                if (el.tagName === "SELECT" || el.tagName === "INPUT") {
                    el.value = "";
                }
            });

            newCard.querySelectorAll("label").forEach(label => {
                const forVal = label.getAttribute("for");
                if (forVal && forVal.startsWith("tier-1-")) {
                    label.setAttribute("for", forVal.replace("tier-1-", `tier-${newTierNumber}-`));
                }
            });

            // Remove any prior remove button in the clone
            const existingRemove = newCard.querySelector(".remove-tier-btn");
            if (existingRemove) {
                existingRemove.remove();
            }

            // Add remove button for this tier
            const removeBtn = document.createElement("button");
            removeBtn.type = "button";
            removeBtn.textContent = `Remove Tier ${newTierNumber}`;
            removeBtn.className = "btn remove-tier-btn";
            removeBtn.style.marginTop = "10px";
            removeBtn.style.backgroundColor = "#d9534f";
            removeBtn.style.borderColor = "#d9534f";

            removeBtn.addEventListener("click", () => {
                tierContainer.removeChild(newCard);
                tierCount--;
            });

            newCard.appendChild(removeBtn);
            tierContainer.appendChild(newCard);

            // Enforce filling rule on this new tier
            wireFillingValidationForTier(newTierNumber);

            tierCount++;
        });
    }

});
