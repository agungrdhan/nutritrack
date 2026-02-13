// NutriTrack Food Database
// Nutritional values per 100g unless otherwise noted
// Sources: USDA FoodData Central, WHO dietary guidelines

const FOOD_DATABASE = [
  // ===================== GRAINS & CEREALS =====================
  { id: 1, name: "White Rice (cooked)", category: "Grains", calories: 130, protein: 2.7, carbs: 28.2, fat: 0.3, sugar: 0.1, fiber: 0.4, sodium: 1, cholesterol: 0, servingSize: 200, servingUnit: "g" },
  { id: 2, name: "Brown Rice (cooked)", category: "Grains", calories: 123, protein: 2.7, carbs: 25.6, fat: 1.0, sugar: 0.4, fiber: 1.8, sodium: 4, cholesterol: 0, servingSize: 200, servingUnit: "g" },
  { id: 3, name: "White Bread", category: "Grains", calories: 265, protein: 9.4, carbs: 49.2, fat: 3.2, sugar: 5.0, fiber: 2.7, sodium: 491, cholesterol: 0, servingSize: 30, servingUnit: "g (1 slice)" },
  { id: 4, name: "Whole Wheat Bread", category: "Grains", calories: 247, protein: 13.0, carbs: 41.3, fat: 3.4, sugar: 6.0, fiber: 6.8, sodium: 472, cholesterol: 0, servingSize: 30, servingUnit: "g (1 slice)" },
  { id: 5, name: "Oatmeal (cooked)", category: "Grains", calories: 71, protein: 2.5, carbs: 12.0, fat: 1.5, sugar: 0.3, fiber: 1.7, sodium: 4, cholesterol: 0, servingSize: 240, servingUnit: "g (1 bowl)" },
  { id: 6, name: "Pasta (cooked)", category: "Grains", calories: 131, protein: 5.0, carbs: 25.4, fat: 1.1, sugar: 0.6, fiber: 1.8, sodium: 1, cholesterol: 0, servingSize: 200, servingUnit: "g" },
  { id: 7, name: "Corn Tortilla", category: "Grains", calories: 218, protein: 5.7, carbs: 44.6, fat: 2.9, sugar: 1.1, fiber: 5.5, sodium: 427, cholesterol: 0, servingSize: 30, servingUnit: "g (1 tortilla)" },
  { id: 8, name: "Nasi Goreng (Fried Rice)", category: "Grains", calories: 168, protein: 4.5, carbs: 24.0, fat: 6.2, sugar: 1.0, fiber: 0.8, sodium: 520, cholesterol: 25, servingSize: 250, servingUnit: "g" },
  { id: 9, name: "Noodles (cooked)", category: "Grains", calories: 138, protein: 4.5, carbs: 25.6, fat: 2.1, sugar: 0.5, fiber: 1.2, sodium: 5, cholesterol: 29, servingSize: 200, servingUnit: "g" },
  { id: 10, name: "Instant Noodles", category: "Grains", calories: 457, protein: 9.0, carbs: 56.0, fat: 19.9, sugar: 4.0, fiber: 2.0, sodium: 1640, cholesterol: 0, servingSize: 85, servingUnit: "g (1 packet)" },

  // ===================== PROTEINS - MEAT =====================
  { id: 11, name: "Chicken Breast (grilled)", category: "Protein", calories: 165, protein: 31.0, carbs: 0, fat: 3.6, sugar: 0, fiber: 0, sodium: 74, cholesterol: 85, servingSize: 150, servingUnit: "g" },
  { id: 12, name: "Chicken Thigh (with skin)", category: "Protein", calories: 229, protein: 24.2, carbs: 0, fat: 14.3, sugar: 0, fiber: 0, sodium: 84, cholesterol: 130, servingSize: 150, servingUnit: "g" },
  { id: 13, name: "Beef Steak (sirloin)", category: "Protein", calories: 206, protein: 26.1, carbs: 0, fat: 10.6, sugar: 0, fiber: 0, sodium: 54, cholesterol: 82, servingSize: 150, servingUnit: "g" },
  { id: 14, name: "Ground Beef (80% lean)", category: "Protein", calories: 254, protein: 17.2, carbs: 0, fat: 20.0, sugar: 0, fiber: 0, sodium: 66, cholesterol: 78, servingSize: 150, servingUnit: "g" },
  { id: 15, name: "Pork Chop (grilled)", category: "Protein", calories: 231, protein: 25.7, carbs: 0, fat: 13.5, sugar: 0, fiber: 0, sodium: 62, cholesterol: 80, servingSize: 150, servingUnit: "g" },
  { id: 16, name: "Lamb (roasted)", category: "Protein", calories: 258, protein: 25.5, carbs: 0, fat: 16.5, sugar: 0, fiber: 0, sodium: 72, cholesterol: 97, servingSize: 150, servingUnit: "g" },
  { id: 17, name: "Turkey Breast", category: "Protein", calories: 135, protein: 30.0, carbs: 0, fat: 0.7, sugar: 0, fiber: 0, sodium: 46, cholesterol: 83, servingSize: 150, servingUnit: "g" },
  { id: 18, name: "Bacon", category: "Protein", calories: 541, protein: 37.0, carbs: 1.4, fat: 42.0, sugar: 0, fiber: 0, sodium: 1717, cholesterol: 110, servingSize: 15, servingUnit: "g (1 strip)" },

  // ===================== PROTEINS - SEAFOOD =====================
  { id: 19, name: "Salmon (baked)", category: "Protein", calories: 208, protein: 20.4, carbs: 0, fat: 13.4, sugar: 0, fiber: 0, sodium: 59, cholesterol: 55, servingSize: 150, servingUnit: "g" },
  { id: 20, name: "Tuna (canned in water)", category: "Protein", calories: 116, protein: 25.5, carbs: 0, fat: 0.8, sugar: 0, fiber: 0, sodium: 338, cholesterol: 42, servingSize: 100, servingUnit: "g" },
  { id: 21, name: "Shrimp (cooked)", category: "Protein", calories: 99, protein: 20.9, carbs: 0.2, fat: 1.7, sugar: 0, fiber: 0, sodium: 224, cholesterol: 189, servingSize: 100, servingUnit: "g" },
  { id: 22, name: "Tilapia (baked)", category: "Protein", calories: 128, protein: 26.2, carbs: 0, fat: 2.7, sugar: 0, fiber: 0, sodium: 56, cholesterol: 57, servingSize: 150, servingUnit: "g" },
  { id: 23, name: "Cod (baked)", category: "Protein", calories: 105, protein: 23.0, carbs: 0, fat: 0.9, sugar: 0, fiber: 0, sodium: 78, cholesterol: 55, servingSize: 150, servingUnit: "g" },

  // ===================== PROTEINS - EGGS & PLANT =====================
  { id: 24, name: "Egg (whole, boiled)", category: "Protein", calories: 155, protein: 12.6, carbs: 1.1, fat: 10.6, sugar: 1.1, fiber: 0, sodium: 124, cholesterol: 373, servingSize: 50, servingUnit: "g (1 egg)" },
  { id: 25, name: "Egg (fried)", category: "Protein", calories: 196, protein: 13.6, carbs: 0.8, fat: 15.3, sugar: 0.4, fiber: 0, sodium: 207, cholesterol: 401, servingSize: 50, servingUnit: "g (1 egg)" },
  { id: 26, name: "Tofu (firm)", category: "Protein", calories: 144, protein: 17.3, carbs: 2.8, fat: 8.7, sugar: 0.6, fiber: 2.3, sodium: 14, cholesterol: 0, servingSize: 125, servingUnit: "g" },
  { id: 27, name: "Tempeh", category: "Protein", calories: 192, protein: 20.3, carbs: 7.6, fat: 10.8, sugar: 0, fiber: 0, sodium: 9, cholesterol: 0, servingSize: 100, servingUnit: "g" },
  { id: 28, name: "Lentils (cooked)", category: "Protein", calories: 116, protein: 9.0, carbs: 20.1, fat: 0.4, sugar: 1.8, fiber: 7.9, sodium: 2, cholesterol: 0, servingSize: 200, servingUnit: "g" },
  { id: 29, name: "Chickpeas (cooked)", category: "Protein", calories: 164, protein: 8.9, carbs: 27.4, fat: 2.6, sugar: 4.8, fiber: 7.6, sodium: 7, cholesterol: 0, servingSize: 150, servingUnit: "g" },
  { id: 30, name: "Black Beans (cooked)", category: "Protein", calories: 132, protein: 8.9, carbs: 23.7, fat: 0.5, sugar: 0.3, fiber: 8.7, sodium: 1, cholesterol: 0, servingSize: 150, servingUnit: "g" },

  // ===================== VEGETABLES =====================
  { id: 31, name: "Broccoli (steamed)", category: "Vegetables", calories: 35, protein: 2.4, carbs: 7.2, fat: 0.4, sugar: 1.4, fiber: 3.3, sodium: 41, cholesterol: 0, servingSize: 150, servingUnit: "g" },
  { id: 32, name: "Spinach (raw)", category: "Vegetables", calories: 23, protein: 2.9, carbs: 3.6, fat: 0.4, sugar: 0.4, fiber: 2.2, sodium: 79, cholesterol: 0, servingSize: 100, servingUnit: "g" },
  { id: 33, name: "Carrot (raw)", category: "Vegetables", calories: 41, protein: 0.9, carbs: 9.6, fat: 0.2, sugar: 4.7, fiber: 2.8, sodium: 69, cholesterol: 0, servingSize: 80, servingUnit: "g (1 medium)" },
  { id: 34, name: "Tomato", category: "Vegetables", calories: 18, protein: 0.9, carbs: 3.9, fat: 0.2, sugar: 2.6, fiber: 1.2, sodium: 5, cholesterol: 0, servingSize: 125, servingUnit: "g (1 medium)" },
  { id: 35, name: "Cucumber", category: "Vegetables", calories: 15, protein: 0.7, carbs: 3.6, fat: 0.1, sugar: 1.7, fiber: 0.5, sodium: 2, cholesterol: 0, servingSize: 100, servingUnit: "g" },
  { id: 36, name: "Sweet Potato (baked)", category: "Vegetables", calories: 90, protein: 2.0, carbs: 20.7, fat: 0.2, sugar: 6.5, fiber: 3.3, sodium: 36, cholesterol: 0, servingSize: 150, servingUnit: "g" },
  { id: 37, name: "Potato (baked)", category: "Vegetables", calories: 93, protein: 2.5, carbs: 21.2, fat: 0.1, sugar: 1.2, fiber: 2.2, sodium: 10, cholesterol: 0, servingSize: 150, servingUnit: "g" },
  { id: 38, name: "Bell Pepper", category: "Vegetables", calories: 31, protein: 1.0, carbs: 6.0, fat: 0.3, sugar: 4.2, fiber: 2.1, sodium: 4, cholesterol: 0, servingSize: 120, servingUnit: "g (1 medium)" },
  { id: 39, name: "Cauliflower", category: "Vegetables", calories: 25, protein: 1.9, carbs: 5.0, fat: 0.3, sugar: 1.9, fiber: 2.0, sodium: 30, cholesterol: 0, servingSize: 125, servingUnit: "g" },
  { id: 40, name: "Green Beans", category: "Vegetables", calories: 31, protein: 1.8, carbs: 7.0, fat: 0.1, sugar: 3.3, fiber: 3.4, sodium: 6, cholesterol: 0, servingSize: 100, servingUnit: "g" },
  { id: 41, name: "Lettuce (iceberg)", category: "Vegetables", calories: 14, protein: 0.9, carbs: 3.0, fat: 0.1, sugar: 2.0, fiber: 1.2, sodium: 10, cholesterol: 0, servingSize: 80, servingUnit: "g" },
  { id: 42, name: "Kale", category: "Vegetables", calories: 49, protein: 4.3, carbs: 8.8, fat: 0.9, sugar: 2.3, fiber: 3.6, sodium: 38, cholesterol: 0, servingSize: 70, servingUnit: "g" },
  { id: 43, name: "Corn (boiled)", category: "Vegetables", calories: 96, protein: 3.4, carbs: 21.0, fat: 1.5, sugar: 4.5, fiber: 2.4, sodium: 1, cholesterol: 0, servingSize: 150, servingUnit: "g (1 ear)" },
  { id: 44, name: "Cabbage", category: "Vegetables", calories: 25, protein: 1.3, carbs: 5.8, fat: 0.1, sugar: 3.2, fiber: 2.5, sodium: 18, cholesterol: 0, servingSize: 100, servingUnit: "g" },

  // ===================== FRUITS =====================
  { id: 45, name: "Banana", category: "Fruits", calories: 89, protein: 1.1, carbs: 22.8, fat: 0.3, sugar: 12.2, fiber: 2.6, sodium: 1, cholesterol: 0, servingSize: 120, servingUnit: "g (1 medium)" },
  { id: 46, name: "Apple", category: "Fruits", calories: 52, protein: 0.3, carbs: 13.8, fat: 0.2, sugar: 10.4, fiber: 2.4, sodium: 1, cholesterol: 0, servingSize: 180, servingUnit: "g (1 medium)" },
  { id: 47, name: "Orange", category: "Fruits", calories: 47, protein: 0.9, carbs: 11.8, fat: 0.1, sugar: 9.4, fiber: 2.4, sodium: 0, cholesterol: 0, servingSize: 150, servingUnit: "g (1 medium)" },
  { id: 48, name: "Strawberries", category: "Fruits", calories: 32, protein: 0.7, carbs: 7.7, fat: 0.3, sugar: 4.9, fiber: 2.0, sodium: 1, cholesterol: 0, servingSize: 150, servingUnit: "g" },
  { id: 49, name: "Blueberries", category: "Fruits", calories: 57, protein: 0.7, carbs: 14.5, fat: 0.3, sugar: 10.0, fiber: 2.4, sodium: 1, cholesterol: 0, servingSize: 150, servingUnit: "g" },
  { id: 50, name: "Mango", category: "Fruits", calories: 60, protein: 0.8, carbs: 15.0, fat: 0.4, sugar: 13.7, fiber: 1.6, sodium: 1, cholesterol: 0, servingSize: 170, servingUnit: "g (1 cup)" },
  { id: 51, name: "Watermelon", category: "Fruits", calories: 30, protein: 0.6, carbs: 7.6, fat: 0.2, sugar: 6.2, fiber: 0.4, sodium: 1, cholesterol: 0, servingSize: 280, servingUnit: "g (1 wedge)" },
  { id: 52, name: "Grapes", category: "Fruits", calories: 69, protein: 0.7, carbs: 18.1, fat: 0.2, sugar: 15.5, fiber: 0.9, sodium: 2, cholesterol: 0, servingSize: 150, servingUnit: "g" },
  { id: 53, name: "Pineapple", category: "Fruits", calories: 50, protein: 0.5, carbs: 13.1, fat: 0.1, sugar: 9.9, fiber: 1.4, sodium: 1, cholesterol: 0, servingSize: 165, servingUnit: "g (1 cup)" },
  { id: 54, name: "Avocado", category: "Fruits", calories: 160, protein: 2.0, carbs: 8.5, fat: 14.7, sugar: 0.7, fiber: 6.7, sodium: 7, cholesterol: 0, servingSize: 100, servingUnit: "g (½ avocado)" },
  { id: 55, name: "Papaya", category: "Fruits", calories: 43, protein: 0.5, carbs: 10.8, fat: 0.3, sugar: 7.8, fiber: 1.7, sodium: 8, cholesterol: 0, servingSize: 150, servingUnit: "g" },

  // ===================== DAIRY =====================
  { id: 56, name: "Whole Milk", category: "Dairy", calories: 61, protein: 3.2, carbs: 4.8, fat: 3.3, sugar: 5.1, fiber: 0, sodium: 43, cholesterol: 10, servingSize: 250, servingUnit: "ml (1 glass)" },
  { id: 57, name: "Skim Milk", category: "Dairy", calories: 34, protein: 3.4, carbs: 5.0, fat: 0.1, sugar: 5.1, fiber: 0, sodium: 42, cholesterol: 2, servingSize: 250, servingUnit: "ml (1 glass)" },
  { id: 58, name: "Greek Yogurt (plain)", category: "Dairy", calories: 97, protein: 9.0, carbs: 3.6, fat: 5.0, sugar: 3.2, fiber: 0, sodium: 47, cholesterol: 13, servingSize: 170, servingUnit: "g" },
  { id: 59, name: "Regular Yogurt (plain)", category: "Dairy", calories: 61, protein: 3.5, carbs: 4.7, fat: 3.3, sugar: 4.7, fiber: 0, sodium: 46, cholesterol: 13, servingSize: 170, servingUnit: "g" },
  { id: 60, name: "Cheddar Cheese", category: "Dairy", calories: 402, protein: 24.9, carbs: 1.3, fat: 33.1, sugar: 0.5, fiber: 0, sodium: 621, cholesterol: 105, servingSize: 30, servingUnit: "g (1 slice)" },
  { id: 61, name: "Mozzarella Cheese", category: "Dairy", calories: 280, protein: 28.0, carbs: 3.1, fat: 17.1, sugar: 1.0, fiber: 0, sodium: 627, cholesterol: 54, servingSize: 30, servingUnit: "g (1 slice)" },
  { id: 62, name: "Butter", category: "Dairy", calories: 717, protein: 0.9, carbs: 0.1, fat: 81.1, sugar: 0.1, fiber: 0, sodium: 11, cholesterol: 215, servingSize: 14, servingUnit: "g (1 tbsp)" },
  { id: 63, name: "Cream Cheese", category: "Dairy", calories: 342, protein: 5.9, carbs: 4.1, fat: 34.2, sugar: 3.8, fiber: 0, sodium: 321, cholesterol: 110, servingSize: 30, servingUnit: "g (1 tbsp)" },

  // ===================== BEVERAGES =====================
  { id: 64, name: "Black Coffee", category: "Beverages", calories: 2, protein: 0.3, carbs: 0, fat: 0, sugar: 0, fiber: 0, sodium: 5, cholesterol: 0, servingSize: 240, servingUnit: "ml (1 cup)" },
  { id: 65, name: "Coffee with Milk & Sugar", category: "Beverages", calories: 50, protein: 1.5, carbs: 8.0, fat: 1.5, sugar: 7.0, fiber: 0, sodium: 25, cholesterol: 5, servingSize: 240, servingUnit: "ml (1 cup)" },
  { id: 66, name: "Latte (whole milk)", category: "Beverages", calories: 150, protein: 8.0, carbs: 13.0, fat: 6.0, sugar: 12.0, fiber: 0, sodium: 115, cholesterol: 25, servingSize: 350, servingUnit: "ml (12 oz)" },
  { id: 67, name: "Cappuccino", category: "Beverages", calories: 80, protein: 4.5, carbs: 6.5, fat: 3.5, sugar: 6.0, fiber: 0, sodium: 60, cholesterol: 15, servingSize: 250, servingUnit: "ml" },
  { id: 68, name: "Green Tea", category: "Beverages", calories: 2, protein: 0.5, carbs: 0, fat: 0, sugar: 0, fiber: 0, sodium: 1, cholesterol: 0, servingSize: 240, servingUnit: "ml (1 cup)" },
  { id: 69, name: "Orange Juice", category: "Beverages", calories: 45, protein: 0.7, carbs: 10.4, fat: 0.2, sugar: 8.4, fiber: 0.2, sodium: 1, cholesterol: 0, servingSize: 250, servingUnit: "ml (1 glass)" },
  { id: 70, name: "Cola (regular)", category: "Beverages", calories: 42, protein: 0, carbs: 10.6, fat: 0, sugar: 10.6, fiber: 0, sodium: 4, cholesterol: 0, servingSize: 355, servingUnit: "ml (1 can)" },
  { id: 71, name: "Diet Cola", category: "Beverages", calories: 0, protein: 0, carbs: 0, fat: 0, sugar: 0, fiber: 0, sodium: 28, cholesterol: 0, servingSize: 355, servingUnit: "ml (1 can)" },
  { id: 72, name: "Smoothie (fruit)", category: "Beverages", calories: 68, protein: 1.1, carbs: 16.0, fat: 0.3, sugar: 13.0, fiber: 1.5, sodium: 5, cholesterol: 0, servingSize: 300, servingUnit: "ml" },
  { id: 73, name: "Energy Drink", category: "Beverages", calories: 45, protein: 0.3, carbs: 11.0, fat: 0, sugar: 11.0, fiber: 0, sodium: 75, cholesterol: 0, servingSize: 250, servingUnit: "ml (1 can)" },
  { id: 74, name: "Beer (regular)", category: "Beverages", calories: 43, protein: 0.5, carbs: 3.6, fat: 0, sugar: 0, fiber: 0, sodium: 4, cholesterol: 0, servingSize: 355, servingUnit: "ml (1 can)" },
  { id: 75, name: "Red Wine", category: "Beverages", calories: 85, protein: 0.1, carbs: 2.6, fat: 0, sugar: 0.6, fiber: 0, sodium: 4, cholesterol: 0, servingSize: 150, servingUnit: "ml (1 glass)" },
  { id: 76, name: "Boba / Bubble Tea", category: "Beverages", calories: 120, protein: 1.0, carbs: 28.0, fat: 1.5, sugar: 22.0, fiber: 0, sodium: 30, cholesterol: 5, servingSize: 500, servingUnit: "ml (1 large)" },
  { id: 77, name: "Coconut Water", category: "Beverages", calories: 19, protein: 0.7, carbs: 3.7, fat: 0.2, sugar: 2.6, fiber: 1.1, sodium: 105, cholesterol: 0, servingSize: 330, servingUnit: "ml" },

  // ===================== SNACKS & SWEETS =====================
  { id: 78, name: "Potato Chips", category: "Snacks", calories: 536, protein: 7.0, carbs: 53.0, fat: 35.0, sugar: 0.3, fiber: 4.8, sodium: 525, cholesterol: 0, servingSize: 30, servingUnit: "g (small bag)" },
  { id: 79, name: "Chocolate Bar (milk)", category: "Snacks", calories: 535, protein: 7.6, carbs: 59.4, fat: 29.7, sugar: 52.0, fiber: 3.4, sodium: 79, cholesterol: 23, servingSize: 44, servingUnit: "g (1 bar)" },
  { id: 80, name: "Dark Chocolate (70%)", category: "Snacks", calories: 598, protein: 7.8, carbs: 45.9, fat: 42.6, sugar: 24.0, fiber: 10.9, sodium: 20, cholesterol: 8, servingSize: 30, servingUnit: "g" },
  { id: 81, name: "Almonds", category: "Snacks", calories: 579, protein: 21.2, carbs: 21.6, fat: 49.9, sugar: 4.4, fiber: 12.5, sodium: 1, cholesterol: 0, servingSize: 30, servingUnit: "g (1 handful)" },
  { id: 82, name: "Peanuts", category: "Snacks", calories: 567, protein: 25.8, carbs: 16.1, fat: 49.2, sugar: 4.7, fiber: 8.5, sodium: 18, cholesterol: 0, servingSize: 30, servingUnit: "g (1 handful)" },
  { id: 83, name: "Granola Bar", category: "Snacks", calories: 471, protein: 10.0, carbs: 64.0, fat: 20.0, sugar: 28.0, fiber: 5.0, sodium: 300, cholesterol: 0, servingSize: 40, servingUnit: "g (1 bar)" },
  { id: 84, name: "Cookie (chocolate chip)", category: "Snacks", calories: 488, protein: 5.4, carbs: 64.0, fat: 23.5, sugar: 34.0, fiber: 2.3, sodium: 395, cholesterol: 25, servingSize: 35, servingUnit: "g (1 cookie)" },
  { id: 85, name: "Ice Cream (vanilla)", category: "Snacks", calories: 207, protein: 3.5, carbs: 23.6, fat: 11.0, sugar: 21.2, fiber: 0.7, sodium: 80, cholesterol: 44, servingSize: 130, servingUnit: "g (1 scoop)" },
  { id: 86, name: "Donut (glazed)", category: "Snacks", calories: 421, protein: 4.9, carbs: 55.0, fat: 22.0, sugar: 27.0, fiber: 1.7, sodium: 360, cholesterol: 18, servingSize: 65, servingUnit: "g (1 donut)" },
  { id: 87, name: "Popcorn (plain)", category: "Snacks", calories: 375, protein: 11.1, carbs: 74.3, fat: 4.5, sugar: 0.9, fiber: 14.5, sodium: 8, cholesterol: 0, servingSize: 30, servingUnit: "g" },
  { id: 88, name: "Crackers (soda)", category: "Snacks", calories: 421, protein: 9.0, carbs: 74.0, fat: 9.0, sugar: 6.0, fiber: 2.6, sodium: 1072, cholesterol: 0, servingSize: 30, servingUnit: "g" },
  { id: 89, name: "Trail Mix", category: "Snacks", calories: 462, protein: 13.0, carbs: 44.0, fat: 29.0, sugar: 25.0, fiber: 4.5, sodium: 180, cholesterol: 5, servingSize: 40, servingUnit: "g" },

  // ===================== FAST FOOD & PREPARED =====================
  { id: 90, name: "Hamburger", category: "Fast Food", calories: 295, protein: 17.0, carbs: 24.0, fat: 14.0, sugar: 5.0, fiber: 1.3, sodium: 562, cholesterol: 47, servingSize: 150, servingUnit: "g (1 burger)" },
  { id: 91, name: "Cheeseburger", category: "Fast Food", calories: 330, protein: 20.0, carbs: 26.0, fat: 17.0, sugar: 6.0, fiber: 1.5, sodium: 730, cholesterol: 65, servingSize: 170, servingUnit: "g (1 burger)" },
  { id: 92, name: "French Fries", category: "Fast Food", calories: 312, protein: 3.4, carbs: 41.4, fat: 15.0, sugar: 0.3, fiber: 3.8, sodium: 210, cholesterol: 0, servingSize: 120, servingUnit: "g (medium)" },
  { id: 93, name: "Pizza (pepperoni, 1 slice)", category: "Fast Food", calories: 298, protein: 12.0, carbs: 34.0, fat: 13.0, sugar: 4.0, fiber: 2.5, sodium: 683, cholesterol: 28, servingSize: 107, servingUnit: "g (1 slice)" },
  { id: 94, name: "Fried Chicken (1 piece)", category: "Fast Food", calories: 294, protein: 24.0, carbs: 10.0, fat: 18.0, sugar: 0.5, fiber: 0.5, sodium: 588, cholesterol: 82, servingSize: 130, servingUnit: "g (1 piece)" },
  { id: 95, name: "Hot Dog", category: "Fast Food", calories: 290, protein: 10.0, carbs: 24.0, fat: 18.0, sugar: 4.0, fiber: 0.8, sodium: 810, cholesterol: 44, servingSize: 100, servingUnit: "g (1 hot dog)" },
  { id: 96, name: "Burrito (chicken)", category: "Fast Food", calories: 192, protein: 10.0, carbs: 22.0, fat: 7.5, sugar: 1.5, fiber: 2.0, sodium: 480, cholesterol: 25, servingSize: 250, servingUnit: "g" },
  { id: 97, name: "Sushi Roll (California)", category: "Fast Food", calories: 130, protein: 3.5, carbs: 19.0, fat: 4.5, sugar: 3.2, fiber: 1.5, sodium: 320, cholesterol: 10, servingSize: 180, servingUnit: "g (6 pieces)" },
  { id: 98, name: "Fried Rice (restaurant)", category: "Fast Food", calories: 163, protein: 5.0, carbs: 24.0, fat: 5.5, sugar: 0.8, fiber: 0.9, sodium: 550, cholesterol: 30, servingSize: 250, servingUnit: "g" },
  { id: 99, name: "Pad Thai", category: "Fast Food", calories: 155, protein: 6.5, carbs: 20.0, fat: 5.5, sugar: 5.0, fiber: 1.0, sodium: 580, cholesterol: 35, servingSize: 300, servingUnit: "g" },
  { id: 100, name: "Fish and Chips", category: "Fast Food", calories: 233, protein: 12.0, carbs: 21.0, fat: 12.0, sugar: 0.5, fiber: 2.0, sodium: 430, cholesterol: 35, servingSize: 300, servingUnit: "g" },

  // ===================== SOUPS & SALADS =====================
  { id: 101, name: "Chicken Soup", category: "Soups", calories: 36, protein: 2.5, carbs: 3.5, fat: 1.4, sugar: 0.5, fiber: 0.5, sodium: 340, cholesterol: 10, servingSize: 250, servingUnit: "ml (1 bowl)" },
  { id: 102, name: "Tomato Soup", category: "Soups", calories: 33, protein: 0.8, carbs: 7.0, fat: 0.3, sugar: 4.5, fiber: 0.8, sodium: 380, cholesterol: 0, servingSize: 250, servingUnit: "ml (1 bowl)" },
  { id: 103, name: "Garden Salad (no dressing)", category: "Salads", calories: 20, protein: 1.5, carbs: 3.8, fat: 0.2, sugar: 2.0, fiber: 1.8, sodium: 15, cholesterol: 0, servingSize: 200, servingUnit: "g" },
  { id: 104, name: "Caesar Salad", category: "Salads", calories: 127, protein: 5.5, carbs: 7.0, fat: 9.0, sugar: 1.5, fiber: 1.5, sodium: 350, cholesterol: 15, servingSize: 200, servingUnit: "g" },
  { id: 105, name: "Coleslaw", category: "Salads", calories: 99, protein: 1.0, carbs: 10.0, fat: 6.5, sugar: 7.5, fiber: 1.5, sodium: 200, cholesterol: 5, servingSize: 100, servingUnit: "g" },

  // ===================== SAUCES & CONDIMENTS =====================
  { id: 106, name: "Ketchup", category: "Condiments", calories: 112, protein: 1.0, carbs: 29.3, fat: 0.1, sugar: 22.8, fiber: 0.3, sodium: 907, cholesterol: 0, servingSize: 17, servingUnit: "g (1 tbsp)" },
  { id: 107, name: "Mayonnaise", category: "Condiments", calories: 680, protein: 1.0, carbs: 0.6, fat: 75.0, sugar: 0.6, fiber: 0, sodium: 635, cholesterol: 42, servingSize: 15, servingUnit: "g (1 tbsp)" },
  { id: 108, name: "Soy Sauce", category: "Condiments", calories: 53, protein: 5.6, carbs: 4.9, fat: 0.1, sugar: 0.4, fiber: 0.8, sodium: 5493, cholesterol: 0, servingSize: 15, servingUnit: "ml (1 tbsp)" },
  { id: 109, name: "Olive Oil", category: "Condiments", calories: 884, protein: 0, carbs: 0, fat: 100, sugar: 0, fiber: 0, sodium: 2, cholesterol: 0, servingSize: 15, servingUnit: "ml (1 tbsp)" },
  { id: 110, name: "Honey", category: "Condiments", calories: 304, protein: 0.3, carbs: 82.4, fat: 0, sugar: 82.1, fiber: 0.2, sodium: 4, cholesterol: 0, servingSize: 21, servingUnit: "g (1 tbsp)" },
  { id: 111, name: "Peanut Butter", category: "Condiments", calories: 588, protein: 25.1, carbs: 20.0, fat: 50.0, sugar: 9.2, fiber: 6.0, sodium: 459, cholesterol: 0, servingSize: 32, servingUnit: "g (2 tbsp)" },

  // ===================== BREAKFAST ITEMS =====================
  { id: 112, name: "Pancakes", category: "Breakfast", calories: 227, protein: 6.4, carbs: 28.0, fat: 10.0, sugar: 6.5, fiber: 1.0, sodium: 439, cholesterol: 42, servingSize: 150, servingUnit: "g (2 pancakes)" },
  { id: 113, name: "Waffles", category: "Breakfast", calories: 291, protein: 7.9, carbs: 33.1, fat: 14.1, sugar: 5.0, fiber: 1.5, sodium: 511, cholesterol: 53, servingSize: 100, servingUnit: "g (1 waffle)" },
  { id: 114, name: "Cereal (cornflakes)", category: "Breakfast", calories: 357, protein: 7.5, carbs: 84.1, fat: 0.4, sugar: 10.0, fiber: 3.3, sodium: 729, cholesterol: 0, servingSize: 30, servingUnit: "g" },
  { id: 115, name: "Granola", category: "Breakfast", calories: 471, protein: 10.0, carbs: 64.0, fat: 20.0, sugar: 24.0, fiber: 7.0, sodium: 26, cholesterol: 0, servingSize: 55, servingUnit: "g" },
  { id: 116, name: "Toast with Jam", category: "Breakfast", calories: 290, protein: 5.0, carbs: 54.0, fat: 4.0, sugar: 22.0, fiber: 2.0, sodium: 340, cholesterol: 0, servingSize: 50, servingUnit: "g" },

  // ===================== POPULAR ASIAN DISHES =====================
  { id: 117, name: "Soto Ayam (Chicken Soup)", category: "Asian", calories: 85, protein: 7.5, carbs: 5.0, fat: 4.0, sugar: 0.5, fiber: 0.5, sodium: 480, cholesterol: 25, servingSize: 300, servingUnit: "ml (1 bowl)" },
  { id: 118, name: "Gado-Gado", category: "Asian", calories: 130, protein: 6.0, carbs: 12.0, fat: 7.0, sugar: 4.0, fiber: 3.5, sodium: 350, cholesterol: 0, servingSize: 250, servingUnit: "g" },
  { id: 119, name: "Rendang", category: "Asian", calories: 193, protein: 22.0, carbs: 3.0, fat: 10.5, sugar: 1.0, fiber: 0.5, sodium: 400, cholesterol: 65, servingSize: 150, servingUnit: "g" },
  { id: 120, name: "Satay (chicken, 5 sticks)", category: "Asian", calories: 220, protein: 18.0, carbs: 8.0, fat: 13.0, sugar: 4.5, fiber: 0.5, sodium: 480, cholesterol: 55, servingSize: 150, servingUnit: "g" },
  { id: 121, name: "Bakso (Meatball Soup)", category: "Asian", calories: 74, protein: 5.5, carbs: 7.0, fat: 3.0, sugar: 0.5, fiber: 0.3, sodium: 520, cholesterol: 20, servingSize: 350, servingUnit: "ml (1 bowl)" },
  { id: 122, name: "Nasi Padang (rice + dishes)", category: "Asian", calories: 220, protein: 14.0, carbs: 22.0, fat: 9.0, sugar: 1.5, fiber: 1.0, sodium: 600, cholesterol: 45, servingSize: 350, servingUnit: "g" },
  { id: 123, name: "Mie Goreng (Fried Noodles)", category: "Asian", calories: 170, protein: 5.0, carbs: 22.0, fat: 7.0, sugar: 2.0, fiber: 1.0, sodium: 580, cholesterol: 20, servingSize: 250, servingUnit: "g" },
  { id: 124, name: "Tom Yum Soup", category: "Asian", calories: 48, protein: 4.0, carbs: 5.5, fat: 1.5, sugar: 1.0, fiber: 0.5, sodium: 620, cholesterol: 15, servingSize: 300, servingUnit: "ml (1 bowl)" },
  { id: 125, name: "Pho (Vietnamese soup)", category: "Asian", calories: 65, protein: 5.0, carbs: 8.0, fat: 1.5, sugar: 1.0, fiber: 0.5, sodium: 550, cholesterol: 15, servingSize: 400, servingUnit: "ml (1 bowl)" },
  { id: 126, name: "Dim Sum (assorted 5 pcs)", category: "Asian", calories: 235, protein: 10.0, carbs: 22.0, fat: 12.0, sugar: 2.0, fiber: 1.0, sodium: 580, cholesterol: 35, servingSize: 200, servingUnit: "g" },
  { id: 127, name: "Bibimbap", category: "Asian", calories: 130, protein: 7.0, carbs: 18.0, fat: 3.5, sugar: 2.0, fiber: 2.0, sodium: 450, cholesterol: 30, servingSize: 350, servingUnit: "g" },
  { id: 128, name: "Curry Rice (Japanese)", category: "Asian", calories: 150, protein: 5.5, carbs: 22.0, fat: 4.5, sugar: 3.0, fiber: 1.5, sodium: 530, cholesterol: 20, servingSize: 350, servingUnit: "g" },

  // ===================== SUPPLEMENTS & HEALTH =====================
  { id: 129, name: "Protein Shake (whey)", category: "Supplements", calories: 120, protein: 24.0, carbs: 3.0, fat: 1.5, sugar: 1.0, fiber: 0.5, sodium: 150, cholesterol: 35, servingSize: 330, servingUnit: "ml" },
  { id: 130, name: "Protein Bar", category: "Supplements", calories: 380, protein: 20.0, carbs: 42.0, fat: 14.0, sugar: 15.0, fiber: 6.0, sodium: 290, cholesterol: 10, servingSize: 60, servingUnit: "g (1 bar)" },

  // ===================== MISC =====================
  { id: 131, name: "White Sugar", category: "Condiments", calories: 387, protein: 0, carbs: 100, fat: 0, sugar: 100, fiber: 0, sodium: 1, cholesterol: 0, servingSize: 5, servingUnit: "g (1 tsp)" },
  { id: 132, name: "Coconut Milk", category: "Dairy", calories: 230, protein: 2.3, carbs: 5.5, fat: 23.8, sugar: 3.3, fiber: 0, sodium: 15, cholesterol: 0, servingSize: 100, servingUnit: "ml" },
  { id: 133, name: "Almond Milk (unsweetened)", category: "Dairy", calories: 15, protein: 0.6, carbs: 0.3, fat: 1.2, sugar: 0, fiber: 0.2, sodium: 72, cholesterol: 0, servingSize: 250, servingUnit: "ml (1 glass)" },
  { id: 134, name: "Oat Milk", category: "Dairy", calories: 43, protein: 1.0, carbs: 7.0, fat: 1.5, sugar: 3.2, fiber: 0.8, sodium: 50, cholesterol: 0, servingSize: 250, servingUnit: "ml (1 glass)" },
  { id: 135, name: "Rice Cake", category: "Snacks", calories: 387, protein: 8.0, carbs: 82.0, fat: 2.8, sugar: 0.3, fiber: 3.0, sodium: 286, cholesterol: 0, servingSize: 9, servingUnit: "g (1 cake)" },
  { id: 136, name: "Hummus", category: "Snacks", calories: 166, protein: 7.9, carbs: 14.3, fat: 9.6, sugar: 0.3, fiber: 6.0, sodium: 379, cholesterol: 0, servingSize: 30, servingUnit: "g (2 tbsp)" },
  { id: 137, name: "Guacamole", category: "Snacks", calories: 160, protein: 2.0, carbs: 8.5, fat: 14.7, sugar: 0.7, fiber: 6.7, sodium: 375, cholesterol: 0, servingSize: 30, servingUnit: "g (2 tbsp)" },
  { id: 138, name: "Roti / Naan Bread", category: "Grains", calories: 290, protein: 8.7, carbs: 48.0, fat: 7.0, sugar: 3.5, fiber: 2.0, sodium: 418, cholesterol: 0, servingSize: 85, servingUnit: "g (1 piece)" },
  { id: 139, name: "Croissant", category: "Breakfast", calories: 406, protein: 8.2, carbs: 45.8, fat: 21.0, sugar: 11.5, fiber: 2.6, sodium: 334, cholesterol: 67, servingSize: 67, servingUnit: "g (1 piece)" },
  { id: 140, name: "Bagel (plain)", category: "Breakfast", calories: 257, protein: 10.0, carbs: 50.0, fat: 1.6, sugar: 5.6, fiber: 2.2, sodium: 455, cholesterol: 0, servingSize: 105, servingUnit: "g (1 bagel)" },
  { id: 141, name: "Muffin (blueberry)", category: "Breakfast", calories: 377, protein: 6.0, carbs: 50.0, fat: 17.0, sugar: 30.0, fiber: 1.5, sodium: 430, cholesterol: 55, servingSize: 115, servingUnit: "g (1 muffin)" },
  { id: 142, name: "Acai Bowl", category: "Breakfast", calories: 170, protein: 3.0, carbs: 30.0, fat: 6.0, sugar: 18.0, fiber: 5.0, sodium: 15, cholesterol: 0, servingSize: 300, servingUnit: "g" },
  { id: 143, name: "Cottage Cheese", category: "Dairy", calories: 98, protein: 11.1, carbs: 3.4, fat: 4.3, sugar: 2.7, fiber: 0, sodium: 364, cholesterol: 17, servingSize: 110, servingUnit: "g (½ cup)" },
  { id: 144, name: "Dates (dried)", category: "Fruits", calories: 282, protein: 2.5, carbs: 75.0, fat: 0.4, sugar: 63.4, fiber: 8.0, sodium: 2, cholesterol: 0, servingSize: 25, servingUnit: "g (3 dates)" },
  { id: 145, name: "Raisins", category: "Fruits", calories: 299, protein: 3.1, carbs: 79.2, fat: 0.5, sugar: 59.2, fiber: 3.7, sodium: 11, cholesterol: 0, servingSize: 30, servingUnit: "g" },
  { id: 146, name: "Edamame", category: "Vegetables", calories: 121, protein: 11.9, carbs: 8.9, fat: 5.2, sugar: 2.2, fiber: 5.2, sodium: 6, cholesterol: 0, servingSize: 100, servingUnit: "g" },
  { id: 147, name: "Mushrooms (cooked)", category: "Vegetables", calories: 28, protein: 3.6, carbs: 4.4, fat: 0.5, sugar: 2.3, fiber: 2.2, sodium: 2, cholesterol: 0, servingSize: 100, servingUnit: "g" },
  { id: 148, name: "Quinoa (cooked)", category: "Grains", calories: 120, protein: 4.4, carbs: 21.3, fat: 1.9, sugar: 0.9, fiber: 2.8, sodium: 7, cholesterol: 0, servingSize: 185, servingUnit: "g (1 cup)" },
  { id: 149, name: "Chia Seeds", category: "Supplements", calories: 486, protein: 16.5, carbs: 42.1, fat: 30.7, sugar: 0, fiber: 34.4, sodium: 16, cholesterol: 0, servingSize: 15, servingUnit: "g (1 tbsp)" },
  { id: 150, name: "Flaxseed", category: "Supplements", calories: 534, protein: 18.3, carbs: 28.9, fat: 42.2, sugar: 1.6, fiber: 27.3, sodium: 30, cholesterol: 0, servingSize: 10, servingUnit: "g (1 tbsp)" },
];

// Fuzzy search function
function searchFood(query) {
  if (!query || query.trim().length === 0) return [];
  const q = query.toLowerCase().trim();
  const words = q.split(/\s+/);

  const scored = FOOD_DATABASE.map(food => {
    const name = food.name.toLowerCase();
    let score = 0;

    // Exact match
    if (name === q) score += 100;
    // Starts with
    else if (name.startsWith(q)) score += 80;
    // Contains full query
    else if (name.includes(q)) score += 60;
    // All words match
    else if (words.every(w => name.includes(w))) score += 40;
    // Some words match
    else {
      const matchCount = words.filter(w => name.includes(w)).length;
      if (matchCount > 0) score += (matchCount / words.length) * 30;
    }

    // Category match bonus
    if (food.category.toLowerCase().includes(q)) score += 10;

    return { food, score };
  });

  return scored
    .filter(s => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 15)
    .map(s => s.food);
}

// Calculate nutrition for a given food and quantity (in servings)
function calculateNutrition(food, servings) {
  const multiplier = (food.servingSize / 100) * servings;
  return {
    calories: Math.round(food.calories * multiplier),
    protein: +(food.protein * multiplier).toFixed(1),
    carbs: +(food.carbs * multiplier).toFixed(1),
    fat: +(food.fat * multiplier).toFixed(1),
    sugar: +(food.sugar * multiplier).toFixed(1),
    fiber: +(food.fiber * multiplier).toFixed(1),
    sodium: Math.round(food.sodium * multiplier),
    cholesterol: Math.round(food.cholesterol * multiplier),
  };
}

// Daily recommended values (based on 2000 cal diet, WHO/FDA guidelines)
const DAILY_TARGETS = {
  calories: { min: 1600, max: 2400, unit: "kcal", label: "Calories" },
  protein: { min: 50, max: 150, unit: "g", label: "Protein" },
  carbs: { min: 225, max: 325, unit: "g", label: "Carbohydrates" },
  fat: { min: 44, max: 78, unit: "g", label: "Total Fat" },
  sugar: { min: 0, max: 25, unit: "g", label: "Sugar" },
  fiber: { min: 25, max: 38, unit: "g", label: "Fiber" },
  sodium: { min: 500, max: 2300, unit: "mg", label: "Sodium" },
  cholesterol: { min: 0, max: 300, unit: "mg", label: "Cholesterol" },
};
