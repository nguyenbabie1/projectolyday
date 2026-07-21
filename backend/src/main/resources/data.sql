INSERT IGNORE INTO roles (role_name) VALUES ('CUSTOMER'), ('STAFF'), ('ADMIN');

INSERT IGNORE INTO categories (name) VALUES ('Coffee'), ('Tea'), ('Pastry');

INSERT IGNORE INTO products (category_id, name, base_price, image_url, status)
VALUES
  (1, 'Cà phê sữa đá', 25000, '/images/ca-phe-sua-da.png', 'ACTIVE'),
  (1, 'Cà phê đen', 20000, '/images/ca-phe-den.png', 'ACTIVE'),
  (2, 'Trà đào', 30000, '/images/tra-dao.png', 'ACTIVE');

INSERT IGNORE INTO sizes (name, extra_price) VALUES ('S', 0), ('M', 5000), ('L', 10000);

INSERT IGNORE INTO toppings (name, price) VALUES ('Trân châu', 5000), ('Thạch dừa', 4000), ('Syrup', 3000);

INSERT IGNORE INTO promotions (code, discount_type, discount_value, minimum_order, start_date, end_date, usage_limit, status)
VALUES ('WELCOME10', 'PERCENTAGE', 10, 0, NOW(), DATE_ADD(NOW(), INTERVAL 30 DAY), 100, 'ACTIVE');
