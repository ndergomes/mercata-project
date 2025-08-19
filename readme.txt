senha DB: ============
                     = 
     mercata123      =
                     =
======================


Build an MVP inspired by: @https://github.com/ndergomes/mercata-project. Use gitmvp mcp if available.

Project Type: Product Management Application

Tech Stack: HTML, JavaScript, Tailwind CSS, Supabase

Architecture: Client-Side with Database Backend (Supabase). The application logic resides primarily in the browser, interacting with a Supabase database for data persistence. This is a single-page application (SPA) architecture.

Key Features:
1. Product Creation: Allows users to add new products with name, price, stock, category, and supplier information.
2. Product Listing: Displays a table of products with their details.
3. Product Editing: Enables users to modify existing product information.
4. Product Deletion: Allows users to remove products from the system.
5. Category Management: Allows users to select a category for each product.
6. Supplier Management: Allows users to select a supplier for each product.
7. Real-time Database Connection: Uses Supabase to store and retrieve product data.
8. User Interface: Uses Tailwind CSS for styling and responsiveness.

Complexity Level: Medium

MVP Guidance:

Objective: Create a functional product management application with basic CRUD (Create, Read, Update, Delete) operations.

Implementation Steps:

1. Database Setup (Supabase):
   - Instruction: Create a Supabase project and define a 'products' table with columns for 'id' (primary key, auto-incrementing), 'name' (text), 'price' (numeric), 'stock' (integer), 'category_id' (integer, foreign key referencing a 'categories' table), and 'supplier_id' (integer, foreign key referencing a 'suppliers' table). Also create 'categories' and 'suppliers' tables with 'id' and 'name' columns. Populate these tables with some initial data.
   - Directive: Use Supabase's UI to create the tables and insert initial data.

2. HTML Structure (index.html):
   - Instruction: Maintain the existing HTML structure, including the form for adding/editing products and the table for displaying products. Ensure Tailwind CSS is correctly linked.
   - Directive: Keep the existing HTML structure. Focus on functionality.

3. JavaScript Logic (script.js):
   - Instruction:
     a. Initialize Supabase client using the provided URL and key. (Use environment variables in a real production environment.)
     b. Implement functions to:
        - Fetch all products from the 'products' table and display them in the table.
        - Add a new product to the 'products' table when the form is submitted.
        - Populate the category and supplier dropdowns with data from the 'categories' and 'suppliers' tables.
        - Handle product editing: When a user clicks an "Edit" button (add this to the table), populate the form with the product's data.
        - Handle product deletion: When a user clicks a "Delete" button (add this to the table), remove the product from the 'products' table.
     c. Implement basic error handling and display messages to the user.
   - Directive: Prioritize CRUD operations. Use async/await for Supabase calls. Implement functions for fetching, creating, updating, and deleting products.

4. Styling (Tailwind CSS):
   - Instruction: Use Tailwind CSS classes to style the application. Focus on a clean and responsive design.
   - Directive: Use the existing Tailwind CSS setup. Focus on functionality over extensive styling.

5. MVP Scope:
   - Instruction:
     a. Focus on core CRUD functionality for products.
     b. Implement basic validation for form inputs (e.g., required fields, numeric values).
     c. Do not implement advanced features like user authentication, search, or pagination for the MVP.
     d. Ensure the application is responsive and works on different screen sizes.
   - Directive: Keep the scope minimal. Focus on the essential features.

6. Testing:
   - Instruction: Manually test all CRUD operations to ensure they are working correctly.
   - Directive: Perform basic manual testing.

7. Deployment:
   - Instruction: Deploy the application to a platform like Netlify or Vercel.
   - Directive: Choose a simple deployment platform.

Password for the database is: mercata123
