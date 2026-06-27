use studio;

drop table Order_Items;
drop table Orders;
drop table Foods;

-- Create the Foods table
CREATE TABLE Foods (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    pic VARCHAR(255),        -- URL or filename for the picture
    info TEXT,               -- Detailed information about the food
    price DECIMAL(10, 2) NOT NULL,
    category VARCHAR(100)    -- Category (e.g., starter, main course, dessert)
);

-- Create the Order table
CREATE TABLE Orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(255) NOT NULL,
    city VARCHAR(100) NOT NULL,
    region VARCHAR(100),    -- Region or district
    zip VARCHAR(20),
    state VARCHAR(100),
    address TEXT NOT NULL,
    date DATETIME DEFAULT CURRENT_TIMESTAMP,
    note TEXT,              -- Any additional notes for the order
    payment_method VARCHAR(50) NOT NULL  -- e.g., Credit Card, PayPal
);

-- Create the Order_Items table
CREATE TABLE Order_Items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT NOT NULL,    -- Foreign key to the Orders table
    food_id INT NOT NULL,     -- Foreign key to the Foods table
    quantity INT NOT NULL DEFAULT 1,  -- Quantity of the food item
    price DECIMAL(10, 2) NOT NULL,    -- Price at the time of order

    FOREIGN KEY (order_id) REFERENCES Orders(id) ON DELETE CASCADE,
    FOREIGN KEY (food_id) REFERENCES Foods(id) ON DELETE CASCADE
);

INSERT INTO Foods (name, pic, info, price, category) VALUES
    -- Dessert
    ('Chocolate Cake', 'chocolate_cake.jpg', 'Rich chocolate sponge with ganache.', 5.00, 'Dessert'),
    ('Apple Pie', 'apple_pie.jpg', 'Traditional apple pie with a flaky crust.', 4.50, 'Dessert'),
    ('Ice Cream Sundae', 'ice_cream_sundae.jpg', 'Vanilla ice cream with chocolate syrup and toppings.', 3.50, 'Dessert'),
    ('Tiramisu', 'tiramisu.jpg', 'Classic Italian dessert with coffee flavor.', 6.00, 'Dessert'),

    -- Drinks
    ('Cappuccino', 'cappuccino.jpg', 'Freshly brewed coffee with steamed milk foam.', 3.00, 'Drinks'),
    ('Lemonade', 'lemonade.jpg', 'Freshly squeezed lemons with a hint of sugar.', 2.50, 'Drinks'),
    ('Green Smoothie', 'green_smoothie.jpg', 'A healthy blend of spinach, apple, and banana.', 4.00, 'Drinks'),
    ('Iced Tea', 'iced_tea.jpg', 'Cold black tea with lemon and mint.', 2.00, 'Drinks'),

    -- Appetizers
    ('Garlic Bread', 'garlic_bread.jpg', 'Toasted bread with garlic and herbs.', 3.50, 'Appetizers'),
    ('Bruschetta', 'bruschetta.jpg', 'Grilled bread topped with diced tomatoes and basil.', 4.00, 'Appetizers'),
    ('Mozzarella Sticks', 'mozzarella_sticks.jpg', 'Fried mozzarella served with marinara sauce.', 5.00, 'Appetizers'),
    ('Stuffed Mushrooms', 'stuffed_mushrooms.jpg', 'Mushrooms stuffed with cheese and herbs.', 6.00, 'Appetizers'),

    -- Main Course
    ('Grilled Chicken', 'grilled_chicken.jpg', 'Grilled chicken breast served with vegetables.', 10.00, 'Main Course'),
    ('Spaghetti Bolognese', 'spaghetti_bolognese.jpg', 'Classic Italian pasta with meat sauce.', 12.00, 'Main Course'),
    ('Beef Steak', 'beef_steak.jpg', 'Juicy steak cooked to your preference.', 15.00, 'Main Course'),
    ('Vegetable Stir-fry', 'vegetable_stir_fry.jpg', 'Mixed vegetables stir-fried with soy sauce.', 8.00, 'Main Course'),

    -- Salads
    ('Caesar Salad', 'caesar_salad.jpg', 'Romaine lettuce, parmesan, and croutons with Caesar dressing.', 7.00, 'Salads'),
    ('Greek Salad', 'greek_salad.jpg', 'Tomatoes, cucumbers, olives, and feta cheese.', 6.50, 'Salads'),
    ('Quinoa Salad', 'quinoa_salad.jpg', 'Healthy quinoa salad with mixed greens and lemon dressing.', 8.00, 'Salads'),
    ('Caprese Salad', 'caprese_salad.jpg', 'Fresh mozzarella, tomatoes, and basil with balsamic drizzle.', 7.50, 'Salads'),

    -- Snacks
    ('Chips & Salsa', 'chips_salsa.jpg', 'Crispy tortilla chips with spicy salsa.', 3.00, 'Snacks'),
    ('Pretzels', 'pretzels.jpg', 'Soft pretzels served with mustard.', 2.50, 'Snacks'),
    ('Popcorn', 'popcorn.jpg', 'Buttery popcorn freshly popped.', 2.00, 'Snacks'),
    ('Nachos', 'nachos.jpg', 'Tortilla chips topped with cheese and jalapenos.', 5.00, 'Snacks'),

    -- Sushi
    ('California Roll', 'california_roll.jpg', 'Crab, avocado, cucumber rolled in rice and seaweed.', 8.00, 'Sushi'),
    ('Spicy Tuna Roll', 'spicy_tuna_roll.jpg', 'Fresh tuna with spicy mayo sauce.', 9.00, 'Sushi'),
    ('Salmon Nigiri', 'salmon_nigiri.jpg', 'Sliced salmon over vinegared rice.', 10.00, 'Sushi'),
    ('Eel Roll', 'eel_roll.jpg', 'Grilled eel with avocado and cucumber.', 11.00, 'Sushi');


INSERT INTO Orders (name, phone, email, city, region, zip, state, address, date, note, payment_method) VALUES
    ('John Doe', '123-456-7890', 'johndoe@example.com', 'New York', 'Manhattan', '10001', 'NY', '123 5th Ave', NOW(), 'Leave at front door', 'Credit Card'),
    ('Jane Smith', '234-567-8901', 'janesmith@example.com', 'Los Angeles', 'Central LA', '90001', 'CA', '456 Hollywood Blvd', NOW(), 'No onions', 'PayPal'),
    ('Alice Johnson', '345-678-9012', 'alicejohnson@example.com', 'Chicago', 'Loop', '60601', 'IL', '789 Michigan Ave', NOW(), 'Call when arriving', 'Cash'),
    ('Bob Brown', '456-789-0123', 'bobbrown@example.com', 'Houston', 'Downtown', '77001', 'TX', '101 Market St', NOW(), 'Deliver between 5-6 PM', 'Credit Card'),
    ('Emily Davis', '567-890-1234', 'emilydavis@example.com', 'Miami', 'South Beach', '33101', 'FL', '202 Ocean Dr', NOW(), 'Extra napkins, please', 'Credit Card'),
    ('Michael Green', '678-901-2345', 'michaelgreen@example.com', 'Boston', 'Back Bay', '02116', 'MA', '303 Commonwealth Ave', NOW(), 'Ring bell', 'PayPal'),
    ('Sophia White', '789-012-3456', 'sophiawhite@example.com', 'San Francisco', 'Nob Hill', '94101', 'CA', '404 California St', NOW(), 'No contact delivery', 'Credit Card'),
    ('David Blue', '890-123-4567', 'davidblue@example.com', 'Seattle', 'Capitol Hill', '98101', 'WA', '505 Broadway', NOW(), 'Please include utensils', 'Cash'),
    ('Isabella Black', '901-234-5678', 'isabellablack@example.com', 'Austin', 'Downtown', '78701', 'TX', '606 Congress Ave', NOW(), 'Extra sauce', 'Credit Card'),
    ('Liam Grey', '012-345-6789', 'liamgrey@example.com', 'Denver', 'Cherry Creek', '80201', 'CO', '707 Colfax Ave', NOW(), 'Leave at reception', 'PayPal');

INSERT INTO Order_Items (order_id, food_id, quantity, price) VALUES
    -- Order 1 (John Doe)
    (1, 1, 2, 5.00),  -- Chocolate Cake
    (1, 5, 1, 3.00),  -- Cappuccino
    (1, 17, 1, 7.00), -- Caesar Salad

    -- Order 2 (Jane Smith)
    (2, 9, 1, 3.50),  -- Garlic Bread
    (2, 14, 1, 12.00), -- Spaghetti Bolognese
    (2, 8, 2, 2.00),  -- Iced Tea

    -- Order 3 (Alice Johnson)
    (3, 3, 1, 3.50),  -- Ice Cream Sundae
    (3, 10, 2, 4.00), -- Bruschetta
    (3, 20, 1, 7.50), -- Caprese Salad

    -- Order 4 (Bob Brown)
    (4, 13, 1, 10.00), -- Grilled Chicken
    (4, 18, 1, 6.50), -- Greek Salad
    (4, 22, 2, 2.50), -- Pretzels

    -- Order 5 (Emily Davis)
    (5, 15, 1, 15.00), -- Beef Steak
    (5, 6, 1, 2.50),  -- Lemonade
    (5, 21, 1, 3.00), -- Chips & Salsa

    -- Order 6 (Michael Green)
    (6, 4, 1, 6.00),  -- Tiramisu
    (6, 19, 1, 8.00), -- Quinoa Salad
    (6, 7, 1, 4.00),  -- Green Smoothie

    -- Order 7 (Sophia White)
    (7, 16, 1, 8.00); -- Vegetable Stir-fry
