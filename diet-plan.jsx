import { useState } from "react";

const schedule = {
  timings: [
    { time: "6:00 AM", label: "Wake Up", icon: "🌅" },
    { time: "6:15 AM", label: "Pre-Workout / Breakfast", icon: "🍳" },
    { time: "7:30 AM", label: "Post-Workout Snack", icon: "🥛" },
    { time: "8:40 AM", label: "Leave for Office", icon: "🚌" },
    { time: "11:00 AM", label: "Mid-Morning Snack", icon: "🥜" },
    { time: "1:30 PM", label: "Lunch", icon: "🍱" },
    { time: "4:30 PM", label: "Evening Snack", icon: "🧆" },
    { time: "6:30 PM", label: "Return Home", icon: "🏠" },
    { time: "7:30 PM", label: "Gym", icon: "🏋️" },
    { time: "9:15 PM", label: "Post-Gym Dinner", icon: "🍛" },
    { time: "10:30 PM", label: "Bedtime Snack", icon: "🌙" },
  ]
};

// 4 weeks, 7 days each
const weeks = [
  {
    week: 1,
    theme: "Foundation Week — Build the Habit",
    color: "#10b981",
    days: [
      {
        day: "Mon", protein: 118,
        meals: {
          breakfast: { name: "Moong Dal Chilla + Curd", items: ["2 moong dal chillas (besan + moong mix)", "1 cup low-fat dahi", "1 glass water with lemon"], protein: 28, calories: 380, note: "Batter prep: 5 min the night before" },
          postWorkout: { name: "Milk + Banana", items: ["400ml full-fat milk", "1 banana"], protein: 14, calories: 230 },
          midMorning: { name: "Roasted Chana + Buttermilk", items: ["40g roasted chana", "1 glass buttermilk (chaas)"], protein: 14, calories: 185 },
          lunch: { name: "Dal + Roti + Sabzi", items: ["1.5 cups moong dal (cooked)", "2 whole wheat rotis", "Cucumber + tomato salad"], protein: 28, calories: 480 },
          eveningSnack: { name: "Peanut Butter Toast", items: ["2 tbsp peanut butter", "1 multigrain bread slice"], protein: 10, calories: 220 },
          dinner: { name: "Soya Chunks Curry + Roti", items: ["100g soya chunks (dry weight)", "2 rotis", "1 cup salad"], protein: 28, calories: 520 },
          bedtime: { name: "Warm Turmeric Milk", items: ["300ml milk", "pinch turmeric"], protein: 10, calories: 160 },
        }
      },
      {
        day: "Tue", protein: 122,
        meals: {
          breakfast: { name: "Besan Chilla + Paneer", items: ["2 besan chillas", "50g paneer (crumbled inside)", "1 cup green tea"], protein: 26, calories: 360, note: "Quick 8-min cook" },
          postWorkout: { name: "Whey / Milk Shake", items: ["400ml milk", "1 scoop whey OR 2 tbsp peanut butter", "1 banana"], protein: 18, calories: 320 },
          midMorning: { name: "Greek Yogurt + Nuts", items: ["150g hung curd / Greek yogurt", "10g mixed nuts"], protein: 16, calories: 200 },
          lunch: { name: "Rajma + Rice (Packed)", items: ["1.5 cups rajma (cooked — batch)", "1 cup brown/white rice", "Onion salad"], protein: 22, calories: 520 },
          eveningSnack: { name: "Sprouted Moong Chaat", items: ["1 cup sprouted moong", "lemon + chaat masala"], protein: 12, calories: 140 },
          dinner: { name: "Paneer Bhurji + 2 Rotis", items: ["100g paneer bhurji", "2 rotis", "1 cup dahi"], protein: 30, calories: 510 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
      {
        day: "Wed", protein: 120,
        meals: {
          breakfast: { name: "Oats + Milk + PB", items: ["60g oats cooked in 400ml milk", "2 tbsp peanut butter", "1 tsp honey"], protein: 24, calories: 420, note: "Overnight oats — zero morning effort" },
          postWorkout: { name: "Curd + Fruit", items: ["200g dahi", "1 apple or banana"], protein: 12, calories: 220 },
          midMorning: { name: "Roasted Soya + Chaas", items: ["30g roasted soya", "1 glass buttermilk"], protein: 16, calories: 175 },
          lunch: { name: "Chole + Roti (Packed)", items: ["1.5 cups chole", "2 rotis", "Cucumber slices"], protein: 24, calories: 490 },
          eveningSnack: { name: "Peanuts + Milk", items: ["40g peanuts", "1 glass milk"], protein: 14, calories: 280 },
          dinner: { name: "Masoor Dal + Soya Chunks", items: ["1 cup masoor dal", "50g soya chunks", "2 rotis"], protein: 32, calories: 530 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
      {
        day: "Thu", protein: 119,
        meals: {
          breakfast: { name: "Poha + Peanuts + Curd", items: ["1.5 cups poha", "30g peanuts mixed in", "1 cup dahi"], protein: 22, calories: 390, note: "Poha cooks in 7 min" },
          postWorkout: { name: "Milk + Peanut Butter", items: ["400ml milk", "2 tbsp peanut butter"], protein: 16, calories: 290 },
          midMorning: { name: "Chana Chaat", items: ["50g kala chana (boiled)", "lemon + spices"], protein: 13, calories: 160 },
          lunch: { name: "Dal Khichdi + Curd", items: ["1.5 cups moong dal khichdi", "1 cup dahi"], protein: 24, calories: 460 },
          eveningSnack: { name: "Greek Yogurt + Chana", items: ["150g hung curd", "20g roasted chana"], protein: 18, calories: 220 },
          dinner: { name: "Soya Chunks + Rajma Mix", items: ["50g soya + 1 cup rajma curry", "2 rotis"], protein: 30, calories: 510 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
      {
        day: "Fri", protein: 121,
        meals: {
          breakfast: { name: "Paneer Paratha + Curd", items: ["2 paneer parathas (50g paneer filling)", "1 cup dahi"], protein: 26, calories: 430, note: "Make extra for Saturday too" },
          postWorkout: { name: "Milk Shake", items: ["400ml milk", "1 banana", "1 tbsp peanut butter"], protein: 16, calories: 300 },
          midMorning: { name: "Sprouted Moong + Lemon", items: ["1 cup sprouted moong", "lemon + cumin"], protein: 14, calories: 130 },
          lunch: { name: "Soya Chunks Pulao (Packed)", items: ["1.5 cups soya chunk pulao", "1 cup dahi"], protein: 28, calories: 490 },
          eveningSnack: { name: "Roasted Chana + Tea", items: ["50g roasted chana", "1 cup low-sugar tea"], protein: 12, calories: 170 },
          dinner: { name: "Palak Paneer + Roti", items: ["150g palak paneer", "2 rotis", "salad"], protein: 29, calories: 500 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
      {
        day: "Sat", protein: 125,
        meals: {
          breakfast: { name: "Idli + Sambar + Curd", items: ["4 idlis", "1 bowl sambar (dal-based)", "1 cup dahi"], protein: 24, calories: 400, note: "Weekend — spend 15 min" },
          postWorkout: { name: "Paneer Cubes + Milk", items: ["80g raw paneer cubes", "300ml milk"], protein: 26, calories: 330 },
          midMorning: { name: "Mixed Nuts + Fruit", items: ["30g nuts", "1 apple or orange"], protein: 8, calories: 220 },
          lunch: { name: "Rajma Chawal", items: ["2 cups rajma curry", "1 cup rice", "salad + raita"], protein: 28, calories: 580 },
          eveningSnack: { name: "Peanut Butter + Milk", items: ["2 tbsp peanut butter on bread", "1 glass milk"], protein: 16, calories: 310 },
          dinner: { name: "Dal Makhani + Roti", items: ["1.5 cups dal makhani", "2 rotis"], protein: 26, calories: 520 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
      {
        day: "Sun", protein: 116,
        meals: {
          breakfast: { name: "Dalia + Milk (Porridge)", items: ["60g dalia in 400ml milk", "handful raisins + nuts"], protein: 22, calories: 400, note: "Batch cook Sun: rajma, chole, soya for week" },
          postWorkout: { name: "Whey / Banana Shake", items: ["400ml milk", "1 banana", "1 tbsp peanut butter"], protein: 16, calories: 290 },
          midMorning: { name: "Greek Yogurt + Honey", items: ["200g hung curd", "1 tsp honey", "few nuts"], protein: 16, calories: 200 },
          lunch: { name: "Chole Chawal", items: ["2 cups chole", "1 cup rice", "onion salad"], protein: 24, calories: 560 },
          eveningSnack: { name: "Makhana + Buttermilk", items: ["30g roasted makhana", "1 glass chaas"], protein: 8, calories: 150 },
          dinner: { name: "Paneer Tikka + Dal Soup", items: ["150g paneer tikka (grilled)", "1 cup dal soup", "salad"], protein: 34, calories: 510 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
    ]
  },
  {
    week: 2,
    theme: "Momentum Week — Increase Intensity",
    color: "#3b82f6",
    days: [
      {
        day: "Mon", protein: 120,
        meals: {
          breakfast: { name: "Overnight Oats + PB", items: ["60g oats soaked overnight in milk", "2 tbsp peanut butter", "chia seeds 1 tsp"], protein: 26, calories: 420, note: "Prep night before — 2 min" },
          postWorkout: { name: "Milk + Banana", items: ["400ml milk", "1 banana"], protein: 14, calories: 230 },
          midMorning: { name: "Boiled Chana Chaat", items: ["60g kala chana", "onion+tomato+lemon"], protein: 15, calories: 175 },
          lunch: { name: "Soya Chunks Dal (Packed)", items: ["100g soya + 1 cup dal", "2 rotis", "salad"], protein: 30, calories: 510 },
          eveningSnack: { name: "Peanut Butter + Apple", items: ["2 tbsp peanut butter", "1 apple"], protein: 8, calories: 210 },
          dinner: { name: "Rajma + Curd + Roti", items: ["1.5 cups rajma", "2 rotis", "1 cup dahi"], protein: 30, calories: 520 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
      {
        day: "Tue", protein: 124,
        meals: {
          breakfast: { name: "Moong Dal Cheela + Paneer", items: ["2 cheelas with 50g paneer filling", "1 cup dahi"], protein: 28, calories: 380 },
          postWorkout: { name: "Protein Shake / Milk", items: ["400ml milk", "1 scoop whey OR 2 tbsp PB"], protein: 18, calories: 300 },
          midMorning: { name: "Roasted Soya Snack", items: ["40g dry roasted soya chunks", "lime + masala"], protein: 20, calories: 170 },
          lunch: { name: "Paneer Pulao + Raita (Packed)", items: ["1.5 cups paneer pulao", "1 cup raita"], protein: 28, calories: 510 },
          eveningSnack: { name: "Sprouted Moong Salad", items: ["1 cup sprouts", "tomato + cucumber"], protein: 12, calories: 130 },
          dinner: { name: "Masoor Dal + Soya + Roti", items: ["1 cup masoor", "50g soya chunks", "2 rotis"], protein: 32, calories: 530 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
      {
        day: "Wed", protein: 118,
        meals: {
          breakfast: { name: "Besan Chilla + Curd", items: ["2 besan chillas", "1 cup dahi", "green chutney"], protein: 24, calories: 360 },
          postWorkout: { name: "Banana Milk Shake", items: ["400ml milk", "1 banana", "1 tbsp PB"], protein: 16, calories: 300 },
          midMorning: { name: "Greek Yogurt + Chana", items: ["150g hung curd", "30g roasted chana"], protein: 17, calories: 210 },
          lunch: { name: "Dal Chawal (Packed)", items: ["1.5 cups toor dal", "1 cup rice", "papad", "salad"], protein: 22, calories: 480 },
          eveningSnack: { name: "Peanuts + Chaas", items: ["40g peanuts", "1 glass buttermilk"], protein: 12, calories: 230 },
          dinner: { name: "Chole + Paneer Sabzi + Roti", items: ["1 cup chole", "50g paneer sabzi", "2 rotis"], protein: 28, calories: 520 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
      {
        day: "Thu", protein: 122,
        meals: {
          breakfast: { name: "Quinoa Upma / Poha", items: ["60g quinoa cooked with veggies", "1 cup dahi"], protein: 22, calories: 390 },
          postWorkout: { name: "Milk + PB", items: ["400ml milk", "2 tbsp peanut butter"], protein: 16, calories: 290 },
          midMorning: { name: "Boiled Rajma Salad", items: ["60g rajma", "cucumber + lemon"], protein: 13, calories: 160 },
          lunch: { name: "Soya Chunks + Roti + Dahi", items: ["100g soya chunks curry", "2 rotis", "1 cup dahi"], protein: 30, calories: 510 },
          eveningSnack: { name: "Roasted Chana + Milk", items: ["40g roasted chana", "1 glass milk"], protein: 16, calories: 270 },
          dinner: { name: "Palak Dal + Paneer + Roti", items: ["1 cup palak dal", "50g paneer", "2 rotis"], protein: 30, calories: 500 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
      {
        day: "Fri", protein: 120,
        meals: {
          breakfast: { name: "Oats Upma + Curd", items: ["60g oats upma with veggies", "1 cup dahi"], protein: 22, calories: 380 },
          postWorkout: { name: "Milk Shake", items: ["400ml milk", "1 banana", "1 tbsp PB"], protein: 16, calories: 300 },
          midMorning: { name: "Sprouted Moong Chaat", items: ["1 cup sprouted moong", "lemon + masala"], protein: 14, calories: 130 },
          lunch: { name: "Rajma Paratha + Curd (Packed)", items: ["2 rajma stuffed parathas", "1 cup dahi"], protein: 26, calories: 510 },
          eveningSnack: { name: "Peanut Butter + Bread", items: ["2 tbsp PB on 1 multigrain bread"], protein: 10, calories: 220 },
          dinner: { name: "Soya + Chole Curry + Roti", items: ["50g soya + 1 cup chole", "2 rotis"], protein: 32, calories: 540 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
      {
        day: "Sat", protein: 126,
        meals: {
          breakfast: { name: "Pesarattu (Moong Crepes) + Curd", items: ["3 pesarattu (moong dal)", "1 cup dahi"], protein: 26, calories: 390 },
          postWorkout: { name: "Paneer + Milk", items: ["80g raw paneer", "300ml milk"], protein: 26, calories: 330 },
          midMorning: { name: "Mixed Fruit + Greek Yogurt", items: ["1 banana + apple", "150g hung curd"], protein: 14, calories: 270 },
          lunch: { name: "Dal Makhani + Rice + Salad", items: ["2 cups dal makhani", "1 cup rice", "salad + raita"], protein: 28, calories: 580 },
          eveningSnack: { name: "Chana Chaat + Chaas", items: ["60g boiled chana", "1 glass buttermilk"], protein: 16, calories: 220 },
          dinner: { name: "Paneer Bhurji + Roti + Dal", items: ["100g paneer bhurji", "2 rotis", "1 cup dal"], protein: 36, calories: 540 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
      {
        day: "Sun", protein: 118,
        meals: {
          breakfast: { name: "Rajgira (Amaranth) Porridge", items: ["60g rajgira in milk", "nuts + banana"], protein: 22, calories: 420, note: "Batch cook for week 3 starts today" },
          postWorkout: { name: "Whey Shake / Milk", items: ["400ml milk", "1 scoop whey OR 2 tbsp PB"], protein: 18, calories: 290 },
          midMorning: { name: "Curd + Honey + Nuts", items: ["200g dahi", "1 tsp honey", "20g nuts"], protein: 16, calories: 250 },
          lunch: { name: "Mix Veg Dal + Roti + Raita", items: ["1.5 cups mix dal", "2 rotis", "1 cup raita"], protein: 26, calories: 520 },
          eveningSnack: { name: "Makhana + Peanuts", items: ["20g makhana + 20g peanuts"], protein: 8, calories: 190 },
          dinner: { name: "Soya Chunk Masala + Roti", items: ["100g soya chunks", "2 rotis", "salad"], protein: 28, calories: 510 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
    ]
  },
  {
    week: 3,
    theme: "Adaptation Week — Lean & Mean",
    color: "#f59e0b",
    days: [
      {
        day: "Mon", protein: 122,
        meals: {
          breakfast: { name: "Moong Dal Idli + Sambar", items: ["4 moong dal idlis", "1 cup sambar", "1 cup dahi"], protein: 26, calories: 380 },
          postWorkout: { name: "Milk + Banana + PB", items: ["400ml milk", "1 banana", "1 tbsp PB"], protein: 16, calories: 300 },
          midMorning: { name: "Roasted Soya + Lime", items: ["40g roasted soya", "lime water"], protein: 20, calories: 160 },
          lunch: { name: "Chole + Brown Rice (Packed)", items: ["1.5 cups chole", "1 cup brown rice", "salad"], protein: 26, calories: 500 },
          eveningSnack: { name: "Greek Yogurt + Chana", items: ["150g hung curd", "30g chana"], protein: 17, calories: 210 },
          dinner: { name: "Masoor Dal + Paneer + Roti", items: ["1 cup masoor dal", "50g paneer", "2 rotis"], protein: 30, calories: 490 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
      {
        day: "Tue", protein: 120,
        meals: {
          breakfast: { name: "Overnight Oats", items: ["60g oats + milk + chia + PB", "soaked overnight"], protein: 26, calories: 420, note: "2-min prep night before" },
          postWorkout: { name: "Milk Shake", items: ["400ml milk", "1 banana"], protein: 14, calories: 230 },
          midMorning: { name: "Sprouts + Curd", items: ["1 cup moong sprouts", "100g dahi"], protein: 16, calories: 175 },
          lunch: { name: "Soya + Dal (Packed)", items: ["50g soya + 1 cup dal", "2 rotis"], protein: 28, calories: 490 },
          eveningSnack: { name: "Peanut Butter + Milk", items: ["2 tbsp PB", "1 glass milk"], protein: 14, calories: 290 },
          dinner: { name: "Rajma Curry + Roti + Raita", items: ["1.5 cups rajma", "2 rotis", "1 cup raita"], protein: 30, calories: 510 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
      {
        day: "Wed", protein: 118,
        meals: {
          breakfast: { name: "Besan + Spinach Chilla", items: ["2 besan spinach chillas", "1 cup dahi"], protein: 24, calories: 360 },
          postWorkout: { name: "Milk + PB", items: ["400ml milk", "2 tbsp PB"], protein: 16, calories: 290 },
          midMorning: { name: "Boiled Chana + Lemon", items: ["60g kala chana", "lemon + masala"], protein: 15, calories: 170 },
          lunch: { name: "Paneer Bhurji Wrap (Packed)", items: ["100g paneer bhurji in 2 rotis", "curd dip"], protein: 30, calories: 510 },
          eveningSnack: { name: "Makhana + Chaas", items: ["30g makhana", "1 glass buttermilk"], protein: 8, calories: 160 },
          dinner: { name: "Dal + Soya + Roti", items: ["1 cup toor dal", "50g soya chunks", "2 rotis"], protein: 30, calories: 510 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
      {
        day: "Thu", protein: 124,
        meals: {
          breakfast: { name: "Dalia + Milk Porridge", items: ["60g dalia cooked in 400ml milk", "banana", "almonds"], protein: 24, calories: 430 },
          postWorkout: { name: "Whey / Banana Shake", items: ["400ml milk", "1 scoop whey OR 2 tbsp PB"], protein: 18, calories: 300 },
          midMorning: { name: "Greek Yogurt + Seeds", items: ["150g hung curd", "1 tsp chia seeds", "nuts"], protein: 16, calories: 200 },
          lunch: { name: "Soya + Chole + Roti (Packed)", items: ["50g soya + 1 cup chole", "2 rotis"], protein: 30, calories: 510 },
          eveningSnack: { name: "Roasted Peanuts + Chaas", items: ["40g peanuts", "1 glass chaas"], protein: 13, calories: 240 },
          dinner: { name: "Paneer Tikka + Dal Soup", items: ["150g grilled paneer", "1 cup dal soup", "salad"], protein: 36, calories: 490 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
      {
        day: "Fri", protein: 119,
        meals: {
          breakfast: { name: "Poha + Peanuts + Curd", items: ["1.5 cups poha with peanuts", "1 cup dahi"], protein: 22, calories: 390 },
          postWorkout: { name: "Milk + Banana", items: ["400ml milk", "1 banana"], protein: 14, calories: 230 },
          midMorning: { name: "Sprouted Moong Salad", items: ["1 cup sprouts + tomato + cucumber"], protein: 12, calories: 130 },
          lunch: { name: "Dal Khichdi + Raita (Packed)", items: ["1.5 cups moong khichdi", "1 cup raita"], protein: 26, calories: 470 },
          eveningSnack: { name: "Peanut Butter + Apple", items: ["2 tbsp PB", "1 apple"], protein: 8, calories: 210 },
          dinner: { name: "Soya + Palak Paneer + Roti", items: ["50g soya + 50g palak paneer", "2 rotis"], protein: 30, calories: 510 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
      {
        day: "Sat", protein: 128,
        meals: {
          breakfast: { name: "South Indian Thali Breakfast", items: ["2 idli + 1 dosa", "sambar", "1 cup dahi"], protein: 26, calories: 440 },
          postWorkout: { name: "Paneer + Milk", items: ["100g raw paneer", "300ml milk"], protein: 30, calories: 380 },
          midMorning: { name: "Fruit Curd Bowl", items: ["1 banana + apple", "200g dahi"], protein: 14, calories: 280 },
          lunch: { name: "Dal Makhani + Naan + Raita", items: ["2 cups dal makhani", "1 naan", "raita"], protein: 28, calories: 590 },
          eveningSnack: { name: "Roasted Chana + Tea", items: ["50g roasted chana", "low sugar chai"], protein: 12, calories: 170 },
          dinner: { name: "Rajma Masala + Paneer + Roti", items: ["1 cup rajma", "50g paneer", "2 rotis"], protein: 32, calories: 540 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
      {
        day: "Sun", protein: 116,
        meals: {
          breakfast: { name: "Quinoa Porridge + Milk", items: ["60g quinoa in 400ml milk", "nuts + honey"], protein: 24, calories: 440, note: "Batch cook for Week 4" },
          postWorkout: { name: "Milk + PB", items: ["400ml milk", "2 tbsp PB"], protein: 16, calories: 290 },
          midMorning: { name: "Greek Yogurt + Nuts", items: ["200g hung curd", "20g mixed nuts"], protein: 18, calories: 260 },
          lunch: { name: "Mix Dal + Roti + Subzi", items: ["1.5 cups mix dal", "2 rotis", "seasonal sabzi"], protein: 24, calories: 510 },
          eveningSnack: { name: "Peanuts + Chaas", items: ["40g peanuts", "1 glass chaas"], protein: 12, calories: 230 },
          dinner: { name: "Paneer Sabzi + Chole + Roti", items: ["50g paneer + 1 cup chole", "2 rotis"], protein: 28, calories: 520 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
    ]
  },
  {
    week: 4,
    theme: "Peak Week — Results Mode",
    color: "#ef4444",
    days: [
      {
        day: "Mon", protein: 124,
        meals: {
          breakfast: { name: "High Protein Besan Chilla", items: ["3 besan chillas with paneer filling", "1 cup dahi"], protein: 30, calories: 420, note: "Add more protein this week" },
          postWorkout: { name: "Milk + Whey / PB", items: ["400ml milk", "1 scoop whey OR 2 tbsp PB"], protein: 18, calories: 300 },
          midMorning: { name: "Soya Snack + Lime", items: ["40g roasted soya", "lime water"], protein: 20, calories: 160 },
          lunch: { name: "Soya + Rajma + Roti (Packed)", items: ["50g soya + 1 cup rajma", "2 rotis", "salad"], protein: 30, calories: 510 },
          eveningSnack: { name: "Greek Yogurt + Chana", items: ["150g hung curd", "40g roasted chana"], protein: 19, calories: 230 },
          dinner: { name: "Dal + Paneer Bhurji + Roti", items: ["1 cup masoor dal", "100g paneer bhurji", "2 rotis"], protein: 36, calories: 530 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
      {
        day: "Tue", protein: 122,
        meals: {
          breakfast: { name: "Oats + PB + Chia + Milk", items: ["60g overnight oats", "2 tbsp PB", "chia seeds"], protein: 26, calories: 420 },
          postWorkout: { name: "Milk + Banana", items: ["400ml milk", "1 banana"], protein: 14, calories: 230 },
          midMorning: { name: "Sprouts + Curd Salad", items: ["1 cup sprouts", "100g dahi"], protein: 16, calories: 175 },
          lunch: { name: "Chole + Paneer + Roti (Packed)", items: ["1 cup chole", "50g paneer", "2 rotis"], protein: 28, calories: 510 },
          eveningSnack: { name: "Peanut Butter + Milk", items: ["2 tbsp PB", "1 glass milk"], protein: 14, calories: 290 },
          dinner: { name: "Soya Masala + Dal + Roti", items: ["100g soya chunks", "1 cup dal", "2 rotis"], protein: 34, calories: 520 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
      {
        day: "Wed", protein: 120,
        meals: {
          breakfast: { name: "Moong Dal Chilla + Paneer", items: ["2 chillas with 60g paneer", "green chutney + curd"], protein: 30, calories: 400 },
          postWorkout: { name: "Milk + PB", items: ["400ml milk", "2 tbsp PB"], protein: 16, calories: 290 },
          midMorning: { name: "Roasted Chana + Chaas", items: ["50g roasted chana", "1 glass buttermilk"], protein: 15, calories: 200 },
          lunch: { name: "Dal Tadka + Roti + Raita", items: ["1.5 cups dal tadka", "2 rotis", "1 cup raita"], protein: 26, calories: 480 },
          eveningSnack: { name: "Boiled Chana Salad", items: ["60g kala chana", "onion + lemon"], protein: 13, calories: 160 },
          dinner: { name: "Paneer + Rajma + Roti", items: ["100g paneer sabzi", "1 cup rajma", "2 rotis"], protein: 34, calories: 540 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
      {
        day: "Thu", protein: 126,
        meals: {
          breakfast: { name: "High Protein Dalia + Milk", items: ["60g dalia in 400ml milk", "1 tbsp PB mixed in", "banana"], protein: 28, calories: 450 },
          postWorkout: { name: "Whey Shake", items: ["400ml milk", "1 scoop whey"], protein: 22, calories: 300 },
          midMorning: { name: "Greek Yogurt + Almonds", items: ["200g hung curd", "10 almonds"], protein: 20, calories: 250 },
          lunch: { name: "Soya + Masoor + Roti (Packed)", items: ["50g soya + 1 cup masoor dal", "2 rotis", "salad"], protein: 28, calories: 500 },
          eveningSnack: { name: "Peanuts + Buttermilk", items: ["40g peanuts", "1 glass chaas"], protein: 12, calories: 230 },
          dinner: { name: "Palak Paneer + Chole + Roti", items: ["100g palak paneer", "1 cup chole", "2 rotis"], protein: 34, calories: 540 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
      {
        day: "Fri", protein: 122,
        meals: {
          breakfast: { name: "Poha + Peanuts + Egg-free Bhurji", items: ["1 cup poha with peanuts", "50g paneer bhurji", "dahi"], protein: 26, calories: 410 },
          postWorkout: { name: "Milk + Banana + PB", items: ["400ml milk", "1 banana", "1 tbsp PB"], protein: 16, calories: 300 },
          midMorning: { name: "Sprouted Moong + Curd", items: ["1 cup sprouts", "100g dahi"], protein: 16, calories: 175 },
          lunch: { name: "Paneer Pulao + Raita (Packed)", items: ["1.5 cups paneer pulao", "1 cup raita"], protein: 28, calories: 510 },
          eveningSnack: { name: "Roasted Soya + Tea", items: ["40g roasted soya", "low sugar chai"], protein: 20, calories: 160 },
          dinner: { name: "Dal + Soya + Paneer + Roti", items: ["1 cup dal + 50g soya + 50g paneer", "2 rotis"], protein: 36, calories: 540 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
      {
        day: "Sat", protein: 128,
        meals: {
          breakfast: { name: "Celebration Breakfast", items: ["2 paneer parathas", "1 cup dahi", "green chutney"], protein: 28, calories: 460, note: "4 weeks done! Weigh yourself today 🎉" },
          postWorkout: { name: "Paneer + Milk", items: ["100g raw paneer", "300ml milk"], protein: 30, calories: 380 },
          midMorning: { name: "Fruit Bowl + Curd", items: ["mixed fruits", "200g dahi", "seeds"], protein: 14, calories: 290 },
          lunch: { name: "Dal Makhani + Rice + Salad", items: ["2 cups dal makhani", "1 cup rice", "salad + raita"], protein: 28, calories: 580 },
          eveningSnack: { name: "Makhana + Chaas", items: ["30g makhana", "1 glass buttermilk"], protein: 8, calories: 160 },
          dinner: { name: "Paneer Tikka + Soya Dal + Roti", items: ["150g grilled paneer", "50g soya + dal", "2 rotis"], protein: 40, calories: 560 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
      {
        day: "Sun", protein: 118,
        meals: {
          breakfast: { name: "Rajgira / Quinoa Porridge", items: ["60g rajgira in milk", "nuts + honey"], protein: 24, calories: 440 },
          postWorkout: { name: "Milk + PB", items: ["400ml milk", "2 tbsp PB"], protein: 16, calories: 290 },
          midMorning: { name: "Greek Yogurt + Berries", items: ["200g hung curd", "seasonal fruits"], protein: 16, calories: 240 },
          lunch: { name: "Chole + Paneer + Roti + Raita", items: ["1 cup chole", "50g paneer", "2 rotis", "raita"], protein: 28, calories: 540 },
          eveningSnack: { name: "Peanut Butter + Apple", items: ["2 tbsp PB", "1 apple"], protein: 8, calories: 210 },
          dinner: { name: "Masoor Dal + Paneer Bhurji + Roti", items: ["1 cup masoor", "80g paneer bhurji", "2 rotis"], protein: 30, calories: 510 },
          bedtime: { name: "Warm Milk", items: ["300ml milk"], protein: 10, calories: 150 },
        }
      },
    ]
  }
];

const mealKeys = ["breakfast", "postWorkout", "midMorning", "lunch", "eveningSnack", "dinner", "bedtime"];
const mealLabels = {
  breakfast: "🍳 Breakfast (6:15 AM)",
  postWorkout: "🥛 Post-Workout (8:00 AM)",
  midMorning: "🥜 Mid-Morning (11 AM)",
  lunch: "🍱 Lunch (1:30 PM)",
  eveningSnack: "🧆 Eve Snack (4:30 PM)",
  dinner: "🍛 Post-Gym Dinner (9:15 PM)",
  bedtime: "🌙 Bedtime (10:30 PM)",
};

export default function DietPlan() {
  const [activeWeek, setActiveWeek] = useState(0);
  const [activeDay, setActiveDay] = useState(0);
  const [expandedMeal, setExpandedMeal] = useState(null);
  const [activeTab, setActiveTab] = useState("plan");

  const week = weeks[activeWeek];
  const day = week.days[activeDay];

  const tips = [
    { icon: "🥣", title: "Sunday Batch Cook", tip: "Every Sunday, cook rajma / chole / soya chunks in bulk. Store in fridge. Reheat in 3 min all week." },
    { icon: "🌙", title: "Night Prep", tip: "Set oats + milk in a jar before sleeping. Morning breakfast = zero effort." },
    { icon: "🎒", title: "Office Tiffin", tip: "Pack 2 boxes: Box 1 = lunch. Box 2 = evening snack. Cook lunch fresh or from Sunday batch." },
    { icon: "💧", title: "Hydration", tip: "Drink 3.5–4 litres water daily. High protein diet needs it. Carry a 1L bottle to office." },
    { icon: "⚖️", title: "Weigh Weekly", tip: "Weigh yourself every Saturday morning, empty stomach. Target: 0.5–1 kg loss per week." },
    { icon: "🚫", title: "Avoid", tip: "Skip fried food, maida, sugary drinks, packaged biscuits. These sabotage your calorie deficit." },
    { icon: "🥜", title: "Snack Smart", tip: "Always carry roasted chana / soya / peanuts in a small box. Kills cravings without ruining diet." },
    { icon: "🏋️", title: "Post-Gym Rule", tip: "Eat within 45 min of gym. This is your anabolic window. Never skip dinner." },
  ];

  const proteinSources = [
    { food: "Soya Chunks (dry)", protein: "52g/100g", budget: "₹40/100g", ease: "⭐⭐⭐" },
    { food: "Paneer", protein: "18–20g/100g", budget: "₹70/100g", ease: "⭐⭐⭐" },
    { food: "Greek Yogurt", protein: "10g/100g", budget: "₹30/100g", ease: "⭐⭐⭐" },
    { food: "Moong Dal", protein: "18g/cup cooked", budget: "₹20/100g", ease: "⭐⭐⭐" },
    { food: "Kala Chana", protein: "15g/cup cooked", budget: "₹15/100g", ease: "⭐⭐⭐" },
    { food: "Peanut Butter", protein: "25g/100g", budget: "₹50/100g", ease: "⭐⭐⭐" },
    { food: "Milk (500ml)", protein: "16g", budget: "₹30", ease: "⭐⭐⭐" },
    { food: "Rajma", protein: "15g/cup cooked", budget: "₹18/100g", ease: "⭐⭐⭐" },
    { food: "Roasted Chana", protein: "20g/100g", budget: "₹15/100g", ease: "⭐⭐⭐" },
  ];

  return (
    <div style={{
      fontFamily: "'Georgia', serif",
      background: "linear-gradient(135deg, #0f0f23 0%, #1a1a3e 50%, #0f0f23 100%)",
      minHeight: "100vh",
      color: "#e8e4d9",
      padding: "0",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1e1e4a, #2d1b69)",
        padding: "28px 24px 20px",
        borderBottom: "2px solid rgba(255,215,0,0.2)",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: "radial-gradient(circle at 20% 50%, rgba(255,215,0,0.05) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(16,185,129,0.05) 0%, transparent 50%)",
          pointerEvents: "none",
        }} />
        <div style={{ fontSize: 13, letterSpacing: "0.3em", color: "#ffd700", textTransform: "uppercase", marginBottom: 8 }}>
          Personalized Nutrition Protocol
        </div>
        <h1 style={{
          fontSize: 26, fontWeight: "bold", margin: "0 0 6px",
          background: "linear-gradient(135deg, #ffd700, #fff9c4)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          letterSpacing: "-0.5px",
        }}>
          30-Day Lacto-Veg Diet Plan
        </h1>
        <div style={{ fontSize: 13, color: "rgba(232,228,217,0.6)", marginBottom: 16 }}>
          68kg • Daily Gym 1.5hr • Office 10hr • Target: 3–4 kg loss
        </div>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          {[
            { label: "Daily Protein", value: "118–128g" },
            { label: "Daily Calories", value: "~1950–2100" },
            { label: "Deficit", value: "~400–500 kcal" },
          ].map(s => (
            <div key={s.label} style={{
              background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,215,0,0.2)",
              borderRadius: 10, padding: "8px 16px", textAlign: "center",
            }}>
              <div style={{ fontSize: 17, fontWeight: "bold", color: "#ffd700" }}>{s.value}</div>
              <div style={{ fontSize: 11, color: "rgba(232,228,217,0.6)", letterSpacing: "0.1em" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", background: "#111130", borderBottom: "1px solid rgba(255,215,0,0.1)" }}>
        {[["plan", "📅 Diet Plan"], ["tips", "💡 Tips & Rules"], ["sources", "💪 Protein Sources"], ["schedule", "⏰ Daily Schedule"]].map(([key, label]) => (
          <button key={key} onClick={() => setActiveTab(key)} style={{
            flex: 1, padding: "12px 4px", border: "none", cursor: "pointer",
            background: activeTab === key ? "rgba(255,215,0,0.1)" : "transparent",
            color: activeTab === key ? "#ffd700" : "rgba(232,228,217,0.5)",
            borderBottom: activeTab === key ? "2px solid #ffd700" : "2px solid transparent",
            fontSize: 12, fontWeight: activeTab === key ? "bold" : "normal",
            transition: "all 0.2s",
          }}>
            {label}
          </button>
        ))}
      </div>

      {activeTab === "plan" && (
        <div style={{ padding: "16px" }}>
          {/* Week Selector */}
          <div style={{ display: "flex", gap: 8, marginBottom: 16, overflowX: "auto", paddingBottom: 4 }}>
            {weeks.map((w, i) => (
              <button key={i} onClick={() => { setActiveWeek(i); setActiveDay(0); setExpandedMeal(null); }} style={{
                flex: "0 0 auto", padding: "10px 14px", borderRadius: 10, border: "none", cursor: "pointer",
                background: activeWeek === i ? w.color : "rgba(255,255,255,0.06)",
                color: activeWeek === i ? "#fff" : "rgba(232,228,217,0.6)",
                fontSize: 13, fontWeight: activeWeek === i ? "bold" : "normal",
                transition: "all 0.2s",
                boxShadow: activeWeek === i ? `0 4px 15px ${w.color}55` : "none",
              }}>
                Week {w.week}
              </button>
            ))}
          </div>

          {/* Week Theme */}
          <div style={{
            background: `linear-gradient(135deg, ${week.color}22, ${week.color}11)`,
            border: `1px solid ${week.color}44`,
            borderRadius: 12, padding: "10px 16px", marginBottom: 16,
            fontSize: 13, color: week.color, fontWeight: "bold",
          }}>
            🎯 {week.theme}
          </div>

          {/* Day Selector */}
          <div style={{ display: "flex", gap: 6, marginBottom: 16, overflowX: "auto", paddingBottom: 4 }}>
            {week.days.map((d, i) => (
              <button key={i} onClick={() => { setActiveDay(i); setExpandedMeal(null); }} style={{
                flex: "0 0 auto", width: 48, height: 52, borderRadius: 10, border: "none", cursor: "pointer",
                background: activeDay === i ? week.color : "rgba(255,255,255,0.06)",
                color: activeDay === i ? "#fff" : "rgba(232,228,217,0.6)",
                fontSize: 13, fontWeight: activeDay === i ? "bold" : "normal",
                transition: "all 0.2s",
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2,
              }}>
                <span>{d.day}</span>
                <span style={{ fontSize: 10, opacity: 0.7 }}>{d.protein}g</span>
              </button>
            ))}
          </div>

          {/* Protein bar */}
          <div style={{
            background: "rgba(255,255,255,0.05)", borderRadius: 10, padding: "12px 14px", marginBottom: 16,
            display: "flex", alignItems: "center", gap: 12,
          }}>
            <span style={{ fontSize: 12, color: "rgba(232,228,217,0.6)", whiteSpace: "nowrap" }}>Daily Protein</span>
            <div style={{ flex: 1, background: "rgba(255,255,255,0.1)", borderRadius: 6, height: 8 }}>
              <div style={{
                width: `${Math.min(100, (day.protein / 140) * 100)}%`,
                height: "100%", borderRadius: 6,
                background: `linear-gradient(90deg, ${week.color}, ${week.color}cc)`,
                transition: "width 0.5s",
              }} />
            </div>
            <span style={{ fontSize: 14, fontWeight: "bold", color: week.color, whiteSpace: "nowrap" }}>{day.protein}g / 130g</span>
          </div>

          {/* Meals */}
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {mealKeys.map((key) => {
              const meal = day.meals[key];
              if (!meal) return null;
              const isOpen = expandedMeal === key;
              return (
                <div key={key} style={{
                  background: isOpen ? "rgba(255,255,255,0.09)" : "rgba(255,255,255,0.05)",
                  border: isOpen ? `1px solid ${week.color}55` : "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 12, overflow: "hidden", transition: "all 0.2s",
                }}>
                  <button onClick={() => setExpandedMeal(isOpen ? null : key)} style={{
                    width: "100%", padding: "12px 14px", background: "none", border: "none",
                    cursor: "pointer", display: "flex", alignItems: "center", gap: 10, textAlign: "left",
                  }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: 8, flexShrink: 0,
                      background: isOpen ? `${week.color}33` : "rgba(255,255,255,0.07)",
                      display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
                    }}>
                      {mealLabels[key].split(" ")[0]}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12, color: "rgba(232,228,217,0.5)", marginBottom: 2 }}>
                        {mealLabels[key].replace(/^[^\s]+\s/, "").replace(/\s\(.*\)/, "")}
                        <span style={{ color: "rgba(232,228,217,0.35)" }}> • {mealLabels[key].match(/\(([^)]+)\)/)?.[1]}</span>
                      </div>
                      <div style={{ fontSize: 14, fontWeight: "bold", color: "#e8e4d9", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                        {meal.name}
                      </div>
                    </div>
                    <div style={{ textAlign: "right", flexShrink: 0 }}>
                      <div style={{ fontSize: 14, fontWeight: "bold", color: week.color }}>{meal.protein}g</div>
                      <div style={{ fontSize: 11, color: "rgba(232,228,217,0.4)" }}>{meal.calories} cal</div>
                    </div>
                    <div style={{ color: isOpen ? week.color : "rgba(232,228,217,0.3)", fontSize: 16, flexShrink: 0 }}>
                      {isOpen ? "▲" : "▼"}
                    </div>
                  </button>

                  {isOpen && (
                    <div style={{ padding: "0 14px 14px", borderTop: `1px solid rgba(255,255,255,0.07)`, paddingTop: 12 }}>
                      {meal.note && (
                        <div style={{
                          background: `${week.color}22`, border: `1px solid ${week.color}33`,
                          borderRadius: 8, padding: "6px 10px", marginBottom: 10,
                          fontSize: 12, color: week.color,
                        }}>
                          💡 {meal.note}
                        </div>
                      )}
                      {meal.items.map((item, ii) => (
                        <div key={ii} style={{
                          display: "flex", alignItems: "flex-start", gap: 8, padding: "5px 0",
                          borderBottom: ii < meal.items.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none",
                        }}>
                          <div style={{
                            width: 6, height: 6, borderRadius: "50%", background: week.color,
                            flexShrink: 0, marginTop: 6,
                          }} />
                          <span style={{ fontSize: 13, color: "rgba(232,228,217,0.8)", lineHeight: 1.5 }}>{item}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Day Summary */}
          <div style={{
            background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 12, padding: "14px", marginTop: 12,
            display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, textAlign: "center",
          }}>
            <div>
              <div style={{ fontSize: 18, fontWeight: "bold", color: week.color }}>{day.protein}g</div>
              <div style={{ fontSize: 11, color: "rgba(232,228,217,0.5)" }}>Total Protein</div>
            </div>
            <div>
              <div style={{ fontSize: 18, fontWeight: "bold", color: "#60a5fa" }}>~2050</div>
              <div style={{ fontSize: 11, color: "rgba(232,228,217,0.5)" }}>Calories</div>
            </div>
            <div>
              <div style={{ fontSize: 18, fontWeight: "bold", color: "#34d399" }}>~450↓</div>
              <div style={{ fontSize: 11, color: "rgba(232,228,217,0.5)" }}>Deficit</div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "tips" && (
        <div style={{ padding: "16px" }}>
          <div style={{ fontSize: 13, color: "rgba(232,228,217,0.5)", marginBottom: 16, textAlign: "center" }}>
            Follow these rules for maximum results
          </div>
          {tips.map((t, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 12, padding: "14px 16px", marginBottom: 10,
              display: "flex", gap: 14, alignItems: "flex-start",
            }}>
              <div style={{ fontSize: 26, flexShrink: 0 }}>{t.icon}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: "bold", color: "#ffd700", marginBottom: 4 }}>{t.title}</div>
                <div style={{ fontSize: 13, color: "rgba(232,228,217,0.75)", lineHeight: 1.6 }}>{t.tip}</div>
              </div>
            </div>
          ))}

          <div style={{
            background: "linear-gradient(135deg, rgba(239,68,68,0.15), rgba(239,68,68,0.08))",
            border: "1px solid rgba(239,68,68,0.3)",
            borderRadius: 12, padding: "16px", marginTop: 8,
          }}>
            <div style={{ fontSize: 14, fontWeight: "bold", color: "#ef4444", marginBottom: 10 }}>🚨 Weight Loss Rules</div>
            {["Calorie deficit ~400–500 kcal/day is your sweet spot. Don't go below 1800 calories.",
              "Protein protects muscle during weight loss. Never skip protein meals.",
              "Sleep 7–8 hours. Sleep deprivation stalls fat loss.",
              "Don't skip gym. 1.5 hrs burns ~400–600 cal. That's your deficit!",
              "Cheat meals: 1 per week is fine. Full cheat days destroy progress."].map((r, i) => (
              <div key={i} style={{ display: "flex", gap: 8, padding: "5px 0", alignItems: "flex-start" }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#ef4444", flexShrink: 0, marginTop: 6 }} />
                <span style={{ fontSize: 13, color: "rgba(232,228,217,0.8)", lineHeight: 1.5 }}>{r}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === "sources" && (
        <div style={{ padding: "16px" }}>
          <div style={{ fontSize: 13, color: "rgba(232,228,217,0.5)", marginBottom: 16, textAlign: "center" }}>
            Your core protein sources — all budget-friendly
          </div>
          {proteinSources.map((s, i) => (
            <div key={i} style={{
              background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 12, padding: "12px 14px", marginBottom: 8,
              display: "flex", alignItems: "center", gap: 12,
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: `hsl(${i * 35}, 60%, 35%)`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 16, flexShrink: 0,
              }}>
                {["🌾","🧀","🥛","🫘","🫛","🥜","🥛","🫘","🟤"][i]}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: "bold", color: "#e8e4d9" }}>{s.food}</div>
                <div style={{ fontSize: 12, color: "rgba(232,228,217,0.5)" }}>{s.budget} • Ease: {s.ease}</div>
              </div>
              <div style={{
                background: "rgba(16,185,129,0.2)", border: "1px solid rgba(16,185,129,0.3)",
                borderRadius: 8, padding: "4px 10px",
                fontSize: 13, fontWeight: "bold", color: "#10b981",
              }}>
                {s.protein}
              </div>
            </div>
          ))}
          <div style={{
            background: "linear-gradient(135deg, rgba(255,215,0,0.1), rgba(255,215,0,0.05))",
            border: "1px solid rgba(255,215,0,0.2)",
            borderRadius: 12, padding: "14px 16px", marginTop: 4,
          }}>
            <div style={{ fontSize: 13, fontWeight: "bold", color: "#ffd700", marginBottom: 8 }}>💰 Monthly Budget Estimate</div>
            {[
              ["Soya Chunks (2kg/month)", "₹160–200"],
              ["Paneer (2kg/month)", "₹600–800"],
              ["Dal varieties (2kg)", "₹300–400"],
              ["Milk (1L/day × 30)", "₹800–1000"],
              ["Peanut Butter (1kg)", "₹350–500"],
              ["Greek Yogurt / Dahi", "₹400–500"],
              ["Roasted Chana / Snacks", "₹200–300"],
            ].map(([item, cost], i) => (
              <div key={i} style={{
                display: "flex", justifyContent: "space-between", padding: "5px 0",
                borderBottom: i < 6 ? "1px solid rgba(255,255,255,0.05)" : "none",
                fontSize: 13,
              }}>
                <span style={{ color: "rgba(232,228,217,0.7)" }}>{item}</span>
                <span style={{ color: "#ffd700", fontWeight: "bold" }}>{cost}</span>
              </div>
            ))}
            <div style={{
              display: "flex", justifyContent: "space-between", marginTop: 10,
              paddingTop: 10, borderTop: "1px solid rgba(255,215,0,0.2)",
              fontSize: 15, fontWeight: "bold",
            }}>
              <span style={{ color: "#e8e4d9" }}>Total / Month</span>
              <span style={{ color: "#ffd700" }}>₹2,800–3,700</span>
            </div>
          </div>
        </div>
      )}

      {activeTab === "schedule" && (
        <div style={{ padding: "16px" }}>
          <div style={{ fontSize: 13, color: "rgba(232,228,217,0.5)", marginBottom: 16, textAlign: "center" }}>
            Your optimized daily timeline
          </div>
          <div style={{ position: "relative" }}>
            <div style={{
              position: "absolute", left: 27, top: 0, bottom: 0, width: 2,
              background: "linear-gradient(to bottom, #ffd700, #3b82f6, #10b981)",
              borderRadius: 2,
            }} />
            {schedule.timings.map((t, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "flex-start", gap: 14,
                marginBottom: 16, position: "relative",
              }}>
                <div style={{
                  width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
                  background: "#1a1a3e", border: "2px solid #ffd70055",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 13, zIndex: 1, marginTop: 4,
                }}>
                  {t.icon}
                </div>
                <div style={{
                  flex: 1, background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 10, padding: "10px 14px",
                }}>
                  <div style={{ fontSize: 12, color: "#ffd700", fontWeight: "bold" }}>{t.time}</div>
                  <div style={{ fontSize: 14, color: "#e8e4d9" }}>{t.label}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{
            background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.2)",
            borderRadius: 12, padding: "14px 16px", marginTop: 4,
          }}>
            <div style={{ fontSize: 13, fontWeight: "bold", color: "#10b981", marginBottom: 8 }}>✅ Key Timing Rules</div>
            {[
              "Breakfast before leaving home — never skip",
              "Post-workout (8:00 AM) — critical muscle recovery window",
              "Lunch at 1:30 PM — pack from home",
              "Evening snack at 4:30 PM — prevents binge eating at dinner",
              "Dinner within 45 min of gym — anabolic window",
              "Bedtime milk — slow casein protein for overnight recovery",
            ].map((r, i) => (
              <div key={i} style={{ display: "flex", gap: 8, padding: "4px 0", alignItems: "flex-start" }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#10b981", flexShrink: 0, marginTop: 6 }} />
                <span style={{ fontSize: 13, color: "rgba(232,228,217,0.8)", lineHeight: 1.5 }}>{r}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <div style={{
        textAlign: "center", padding: "20px 16px",
        fontSize: 11, color: "rgba(232,228,217,0.3)",
        borderTop: "1px solid rgba(255,255,255,0.06)", marginTop: 8,
      }}>
        Tap any meal to see full details • All protein values are approximate
      </div>
    </div>
  );
}
