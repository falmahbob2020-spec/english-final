// Chem 110 – Chapter 8: Gases. Every question comes only from the chapter file the user sent
// (Kuwait University, Timberlake 13th ed.). Items: [question, options (correct first unless a is given), explanation, a?]
window.LESSON_CHEM8 = (function () {
  const Q = {
    props: [
      ["Which of the following is not part of the kinetic molecular theory of gases?", ["There is very little empty space in a gas.", "A gas is composed of very small particles.", "Gas particles move rapidly.", "Gas particles do not attract or repel one another.", "Gas particles move faster when the temperature increases"], "حسب النظرية، جزيئات الغاز متباعدة جدًا، يعني فيه فراغ وايد مو قليل."],
      ["According to the kinetic molecular theory, gas particles move ________.", ["rapidly in straight lines", "slowly in circles", "only when heated", "randomly but very slowly"], "جزيئات الغاز تتحرك بسرعة وبخطوط مستقيمة."],
      ["According to the kinetic molecular theory, gas particles have ________.", ["essentially no attractive or repulsive forces", "strong attractive forces", "strong repulsive forces", "forces that hold them in a fixed shape"], "ما بينها قوى تجاذب ولا تنافر تقريبًا."],
      ["Compared to the volume of the container, gas particles have ________ volumes.", ["very small", "very large", "equal", "changing"], "جزيئات الغاز صغيرة جدًا مقارنة بحجم الوعاء."],
      ["The kinetic energy of gas particles ________ when the temperature increases.", ["increases", "decreases", "stays the same", "becomes zero"], "الطاقة الحركية تزيد بزيادة الحرارة."],
      ["What percentage of the atmosphere is N₂?", ["78%", "21%", "1%", "50%"], "النيتروجين 78% من الغلاف الجوي."],
      ["What percentage of the atmosphere is O₂?", ["21%", "78%", "1%", "99%"], "الأكسجين 21%، وهو ضروري لكل عمليات الحياة بالنبات والحيوان."],
      ["The other gases (about 1%) in the atmosphere include ________.", ["argon, CO₂ and water vapor", "only O₃", "N₂ and O₂", "helium and neon only"], "الـ 1% الباقية: أرغون وثاني أكسيد الكربون وبخار الماء."],
      ["O₃ is formed in the upper atmosphere by the interaction of oxygen with ________.", ["ultraviolet light", "water vapor", "nitrogen", "carbon dioxide"], "الأوزون يتكون من تفاعل الأكسجين مع الأشعة فوق البنفسجية."],
      ["The volume of a gas is ________.", ["the same as the volume of the container it occupies", "always 22.4 L", "smaller than its container", "fixed and never changes"], "الغاز ياخذ حجم الوعاء اللي هو فيه."],
      ["The volume of a gas is usually measured in ________.", ["liters or milliliters", "atm or mmHg", "Kelvin", "moles"], "الحجم يقاس باللتر أو المليلتر."],
      ["At constant pressure, the volume of a gas ________ with an increase in temperature.", ["increases", "decreases", "does not change", "becomes zero"], "بثبات الضغط، الحجم يزيد بزيادة الحرارة."],
      ["The temperature of a gas relates to the ________ of the molecules.", ["average kinetic energy", "mass", "number", "color"], "الحرارة مرتبطة بمتوسط الطاقة الحركية للجزيئات."],
      ["Gas temperature in gas law problems must be in ________.", ["Kelvin (K)", "degrees Celsius (°C)", "atm", "liters"], "الحرارة بقوانين الغازات لازم تكون بالكلفن."],
      ["Convert 25 °C to Kelvin.", ["298 K", "248 K", "25 K", "273 K"], "K = °C + 273 = 25 + 273 = 298 K."],
      ["Convert −95 °C to Kelvin.", ["178 K", "368 K", "−368 K", "95 K"], "K = −95 + 273 = 178 K."],
      ["When the temperature of a gas is decreased, the molecules have ________.", ["fewer collisions", "more collisions", "the same number of collisions", "no motion at all"], "تقل الحرارة ← تقل التصادمات."],
      ["When the temperature of a gas is increased, the molecules have ________.", ["more collisions", "fewer collisions", "no collisions", "bigger size"], "تزيد الحرارة ← تزيد التصادمات."],
      ["The force of gas particles against the walls of a container is called ________.", ["pressure", "volume", "temperature", "quantity of gas", "density"], "الضغط هو تصادم جزيئات الغاز مع جدران الوعاء."],
      ["A barometer measures ________.", ["the pressure exerted by the gases in the atmosphere", "the temperature of a gas", "the volume of a gas", "the number of moles"], "البارومتر يقيس ضغط غازات الغلاف الجوي."],
      ["A barometer indicates atmospheric pressure as ________.", ["the height in millimeters of the mercury column", "the weight of the air", "the temperature in Kelvin", "the volume of air in liters"], "يبين الضغط كارتفاع عمود الزئبق بالمليمتر."],
      ["Atmospheric pressure ________ as altitude increases.", ["decreases", "increases", "does not change", "doubles"], "الضغط الجوي يقل كل ما ارتفعنا."],
      ["Atmospheric pressure at sea level is ________.", ["1 atm", "0 atm", "22.4 atm", "760 atm"], "عند سطح البحر الضغط الجوي = 1 atm."],
      ["Atmospheric pressure is the pressure exerted by ________.", ["a column of air from the top of the atmosphere to the surface of Earth", "the mercury in a barometer", "water vapor only", "gas inside a closed container"], "هو ضغط عمود الهواء من أعلى الغلاف الجوي لين سطح الأرض."]
    ],
    units: [
      ["What is 475 mmHg expressed in atmospheres?", ["0.625 atm", "475 atm", "3.61 × 10⁵ atm", "2.13 atm"], "475 mmHg × (1 atm / 760 mmHg) = 0.625 atm."],
      ["The pressure in a tire is 2.00 atm. What is this pressure in millimeters of mercury?", ["1520 mmHg", "2.00 mmHg", "22 300 mmHg", "31.12 atm"], "2.00 atm × 760 = 1520 mmHg."],
      ["A 5.00-L tank contains helium gas at 1.50 atm. What is the pressure of the gas in mmHg?", ["1140 mmHg", "1.50 mmHg", "507 mmHg", "760 mmHg", "3800 mmHg"], "1.50 × 760 = 1140 mmHg (حجم الخزان ما يأثر على التحويل)."],
      ["1 atm is equal to ________.", ["760 mmHg", "76 mmHg", "7600 mmHg", "22.4 mmHg"], "1 atm = 760 mmHg بالضبط."],
      ["1 atm is equal to ________ Torr.", ["760", "1", "101.325", "14.7"], "1 atm = 760 Torr بالضبط."],
      ["1 atm is equal to ________.", ["101.325 kPa", "760 kPa", "14.7 kPa", "29.9 kPa"], "1 atm = 101.325 kPa."],
      ["1 atm is equal to ________ Pa.", ["101 325", "760", "1013", "14.7"], "1 atm = 101 325 Pa."],
      ["1 atm is equal to ________ psi (lb/in.²).", ["14.7", "29.9", "760", "101.3"], "1 atm = 14.7 lb/in.²."],
      ["1 atm is equal to ________ inHg.", ["29.9", "14.7", "760", "101.3"], "1 atm = 29.9 inHg."],
      ["Which unit is equal to mmHg?", ["Torr", "atm", "kPa", "psi"], "760 mmHg = 760 Torr، يعني mmHg = Torr."],
      ["What is 380 mmHg in atm?", ["0.500 atm", "2.00 atm", "380 atm", "0.380 atm"], "380 ÷ 760 = 0.500 atm."],
      ["What is 1140 Torr in atm?", ["1.50 atm", "0.667 atm", "1140 atm", "866 400 atm"], "1140 ÷ 760 = 1.50 atm."],
      ["The abbreviation psi stands for ________.", ["pounds per square inch", "pascals per square inch", "pressure standard index", "pounds of solid ice"], "psi = pounds per square inch."]
    ],
    boyle: [
      ["Boyle's law is written as ________.", ["P₁V₁ = P₂V₂", "V₁/T₁ = V₂/T₂", "P₁/T₁ = P₂/T₂", "V₁/n₁ = V₂/n₂"], "قانون بويل: P₁ × V₁ = P₂ × V₂."],
      ["In Boyle's law, the pressure of a gas is ________ related to its volume.", ["inversely", "directly", "not", "equally"], "العلاقة عكسية: يزيد الضغط ← يقل الحجم."],
      ["In Boyle's law, which quantity is held constant?", ["Temperature (and amount of gas)", "Pressure", "Volume", "Nothing"], "الحرارة مو موجودة بالقانون، يعني ثابتة."],
      ["According to Boyle's law, if the volume decreases, the pressure ________.", ["increases", "decreases", "stays the same", "becomes zero"], "علاقة عكسية: يقل الحجم ← يزيد الضغط."],
      ["In Boyle's law, the product P × V is ________ when temperature and amount of gas are constant.", ["constant", "zero", "always increasing", "always decreasing"], "حاصل ضرب P × V ثابت."],
      ["A sample of oxygen gas has a volume of 12.0 L at 600 mmHg. What is the new pressure when the volume changes to 36.0 L at a constant T and n?", ["200 mmHg", "400 mmHg", "1200 mmHg", "700 mmHg", "300 mmHg"], "P₂ = (600 × 12.0) / 36.0 = 200 mmHg."],
      ["The volume of a gas with a pressure of 1.2 atm increases from 1.0 L to 4.0 L. What is the final pressure of the gas, assuming constant temperature and amount of gas?", ["0.30 atm", "1.2 atm", "3.3 atm", "4.8 atm", "1.0 atm"], "P₂ = (1.2 × 1.0) / 4.0 = 0.30 atm."],
      ["A gas has a volume of 2.0 L at 3.0 atm. What is the pressure when the volume becomes 6.0 L (T and n constant)?", ["1.0 atm", "9.0 atm", "4.0 atm", "0.33 atm"], "P₂ = (3.0 × 2.0) / 6.0 = 1.0 atm."],
      ["A gas at 760 mmHg in a 4.0-L container is compressed to 2.0 L (T and n constant). What is the new pressure?", ["1520 mmHg", "380 mmHg", "760 mmHg", "3040 mmHg"], "P₂ = (760 × 4.0) / 2.0 = 1520 mmHg."],
      ["A 10.0-L gas sample is at 1.0 atm. What is its volume when the pressure becomes 2.5 atm (T and n constant)?", ["4.0 L", "25 L", "2.5 L", "12.5 L"], "V₂ = (1.0 × 10.0) / 2.5 = 4.0 L."],
      ["During an inhalation, the lungs ________ and the pressure in the lungs ________.", ["expand, decreases", "expand, increases", "contract, increases", "contract, decreases"], "بالشهيق الرئة تتمدد فيزيد حجمها ويقل الضغط."],
      ["During an inhalation, air flows ________.", ["toward the lower pressure in the lungs", "from the lungs to the outside", "toward higher pressure in the lungs", "nowhere, the pressure is equal"], "الهواء يتحرك من الضغط العالي برا للضغط المنخفض بالرئة."],
      ["During an exhalation, lung volume ________ and pressure within the lungs ________.", ["decreases, increases", "increases, decreases", "decreases, decreases", "increases, increases"], "بالزفير يقل حجم الرئة ويزيد الضغط."],
      ["Breathing (inhalation and exhalation) is an example of ________ law.", ["Boyle's", "Charles's", "Gay-Lussac's", "Dalton's"], "الملف يربط التنفس بقانون بويل (الضغط والحجم)."]
    ],
    charles: [
      ["Charles's law is written as ________.", ["V₁/T₁ = V₂/T₂", "P₁V₁ = P₂V₂", "P₁/T₁ = P₂/T₂", "PT = P₁ + P₂ + P₃"], "قانون تشارلز: V₁/T₁ = V₂/T₂."],
      ["In Charles's law, the Kelvin temperature of a gas is ________ related to the volume.", ["directly", "inversely", "not", "negatively"], "العلاقة طردية: تزيد الحرارة ← يزيد الحجم."],
      ["In Charles's law, which quantities are constant?", ["Pressure and moles of gas", "Temperature and volume", "Volume and moles", "Temperature and pressure"], "الضغط مو موجود بالقانون، يعني ثابت (ومعاه عدد المولات)."],
      ["A balloon has a volume of 785 mL at 21 °C. If the temperature drops to 0 °C, what is the new volume of the balloon at constant pressure and moles?", ["729 ml", "123 ml", "432 ml", "700 ml", "532 ml"], "حول للكلفن: 294 K و 273 K. V₂ = 785 × 273 / 294 = 729 mL."],
      ["Complete the following statement: In Charles's law, the volume of a gas ________ when the ________ decreases.", ["decreases, temperature", "increases, temperature", "increases, quantity of gas", "increases, pressure", "decreases, pressure"], "طردية: تقل الحرارة ← يقل الحجم."],
      ["When the temperature of a sample of gas increases at constant pressure, its volume ________.", ["increases", "decreases", "stays the same", "becomes zero"], "علاقة طردية."],
      ["A gas has a volume of 2.0 L at 300 K. What is its volume at 600 K (P and n constant)?", ["4.0 L", "1.0 L", "2.0 L", "6.0 L"], "V₂ = 2.0 × 600 / 300 = 4.0 L."],
      ["A gas occupies 500 mL at 27 °C. What volume does it occupy at 127 °C (P and n constant)?", ["667 mL", "375 mL", "2350 mL", "106 mL"], "27 °C = 300 K و 127 °C = 400 K. V₂ = 500 × 400 / 300 = 667 mL."],
      ["A 3.0-L gas sample at 273 K is heated to 546 K (P and n constant). What is the new volume?", ["6.0 L", "1.5 L", "3.0 L", "9.0 L"], "الحرارة تضاعفت ← الحجم يتضاعف: 6.0 L."],
      ["In Charles's law problems, the temperature given in °C must first be ________.", ["converted to Kelvin by adding 273", "used directly in °C", "converted to atm", "divided by 273"], "K = °C + 273 قبل الحل."]
    ],
    gay: [
      ["Gay-Lussac's law is written as ________.", ["P₁/T₁ = P₂/T₂", "V₁/T₁ = V₂/T₂", "P₁V₁ = P₂V₂", "V₁/n₁ = V₂/n₂"], "قانون جايلوساك: P₁/T₁ = P₂/T₂."],
      ["In Gay-Lussac's law, the pressure of a gas is ________ related to its Kelvin temperature.", ["directly", "inversely", "not", "negatively"], "العلاقة طردية: تزيد الحرارة ← يزيد الضغط."],
      ["In Gay-Lussac's law, which quantities are constant?", ["Volume and amount of gas", "Pressure and temperature", "Pressure and moles", "Temperature and volume"], "الحجم مو موجود بالقانون، يعني ثابت."],
      ["A gas has a pressure at 2.0 atm at 18 °C. What is the new pressure when the temperature is 62 °C? (Volume and moles remain constant.)", ["2.3 atm", "1.0 atm", "4.1 atm", "3.1 atm", "6.1 atm"], "291 K و 335 K. P₂ = 2.0 × 335 / 291 = 2.3 atm."],
      ["In Gay-Lussac's law, the pressure of a gas increases due to an increase in temperature because ________.", ["the molecules strike the walls of the container more often", "the molecules strike the walls of the container less often", "the molecules get bigger", "there is a decrease in the volume of the container", "there is an increase in the number of gas particles"], "الحرارة تزيد ← التصادمات مع الجدران تزيد ← الضغط يزيد."],
      ["A gas at 1.0 atm and 300 K is heated to 600 K (V and n constant). What is the new pressure?", ["2.0 atm", "0.50 atm", "1.0 atm", "3.0 atm"], "P₂ = 1.0 × 600 / 300 = 2.0 atm."],
      ["A gas at 760 mmHg and 27 °C is heated to 127 °C (V and n constant). What is the new pressure?", ["1013 mmHg", "570 mmHg", "3577 mmHg", "760 mmHg"], "300 K و 400 K. P₂ = 760 × 400 / 300 = 1013 mmHg."],
      ["A gas at 2.0 atm and 400 K is cooled to 200 K (V and n constant). What is the new pressure?", ["1.0 atm", "4.0 atm", "2.0 atm", "0.50 atm"], "P₂ = 2.0 × 200 / 400 = 1.0 atm."]
    ],
    comb: [
      ["The combined gas law is written as ________.", ["P₁V₁/T₁ = P₂V₂/T₂", "P₁V₁ = P₂V₂", "V₁/n₁ = V₂/n₂", "PT = P₁ + P₂ + P₃"], "القانون الموحد: (P₁ × V₁)/T₁ = (P₂ × V₂)/T₂."],
      ["The combined gas law uses the relationships from ________.", ["Boyle's, Charles's and Gay-Lussac's laws", "Avogadro's and Dalton's laws", "Boyle's law only", "Dalton's and Charles's laws"], "يجمع القوانين الثلاثة: بويل وتشارلز وجايلوساك."],
      ["In the combined gas law, which quantity is constant?", ["n (amount of gas)", "P", "V", "T"], "عدد المولات n ثابت."],
      ["A gas has a volume of 675 mL at 35 °C and 646 mmHg pressure. What is the volume (in milliliters) of the gas at −95 °C and a pressure of 802 mmHg? (n is constant.)", ["314 ml", "127 ml", "432 ml", "134 ml", "875 ml"], "308 K و 178 K. V₂ = 675 × 646 × 178 / (308 × 802) = 314 mL."],
      ["At 570. mmHg and 25 °C, a gas sample has a volume of 2270 ml. What is the final pressure (in mmHg) at a volume of 1250 mL and a temperature of 175 °C, if the amount of gas does not change?", ["1560 mmHg", "210 mmHg", "7000 mmHg", "690 mmHg", "470 mmHg"], "298 K و 448 K. P₂ = 570 × 2270 × 448 / (298 × 1250) = 1560 mmHg."],
      ["A gas occupies 1.0 L at 1.0 atm and 273 K. What is its volume at 2.0 atm and 546 K (n constant)?", ["1.0 L", "4.0 L", "0.25 L", "2.0 L"], "V₂ = 1.0 × 1.0 × 546 / (273 × 2.0) = 1.0 L."],
      ["A gas is at 1.0 atm, 2.0 L and 300 K. What is the pressure at 4.0 L and 600 K (n constant)?", ["1.0 atm", "4.0 atm", "0.25 atm", "2.0 atm"], "P₂ = 1.0 × 2.0 × 600 / (300 × 4.0) = 1.0 atm."]
    ],
    avo: [
      ["Avogadro's law is written as ________.", ["V₁/n₁ = V₂/n₂", "P₁/T₁ = P₂/T₂", "P₁V₁ = P₂V₂", "V₁/T₁ = V₂/T₂"], "قانون أفوجادرو: V₁/n₁ = V₂/n₂."],
      ["In Avogadro's law, the volume of a gas is ________ related to the number of moles.", ["directly", "inversely", "not", "negatively"], "العلاقة طردية: تزيد المولات ← يزيد الحجم."],
      ["In Avogadro's law, which quantities are constant?", ["T and P", "V and n", "P and V", "T and V"], "الضغط والحرارة مو موجودين بالقانون، يعني ثابتين."],
      ["In Avogadro's law, n stands for ________.", ["the number of moles", "the pressure", "the temperature", "the volume"], "n = عدد المولات."],
      ["If 0.75 mole of helium gas occupies a volume of 1.5 L, what volume (in liters) will 1.2 moles of helium occupy at the same temperature and pressure?", ["2.4 L", "0.94 L", "1.8 L", "1.0 L"], "V₂ = 1.5 × 1.2 / 0.75 = 2.4 L."],
      ["A gas sample of 0.50 mol occupies 2.0 L. What volume does 1.5 mol occupy at the same T and P?", ["6.0 L", "0.67 L", "3.0 L", "1.5 L"], "V₂ = 2.0 × 1.5 / 0.50 = 6.0 L."],
      ["0.25 mol of a gas occupies 3.0 L. How many moles are in 6.0 L of the gas at the same T and P?", ["0.50 mol", "0.125 mol", "2.0 mol", "0.75 mol"], "n₂ = 0.25 × 6.0 / 3.0 = 0.50 mol."]
    ],
    stp: [
      ["STP stands for ________.", ["Standard Temperature and Pressure", "Standard Time and Pressure", "Specific Temperature and Pressure", "Standard Temperature Point"], "STP = Standard Temperature and Pressure."],
      ["Standard temperature (STP) is ________.", ["0 °C or 273 K", "25 °C or 298 K", "100 °C or 373 K", "0 K"], "الحرارة القياسية = 0 °C = 273 K."],
      ["Standard pressure (STP) is ________.", ["1 atm (760 mmHg)", "0 atm", "2 atm (1520 mmHg)", "22.4 atm"], "الضغط القياسي = 1 atm = 760 mmHg."],
      ["At STP, 1 mole of a gas occupies ________.", ["22.4 L", "1 L", "273 L", "760 L"], "عند STP، المول الواحد = 22.4 L."],
      ["The volume of 1 mole of a gas at STP is called its ________.", ["molar volume", "molar mass", "partial pressure", "standard volume of mercury"], "اسمه الحجم المولاري (molar volume)."],
      ["The volume occupied by 2.75 moles of N₂ gas at STP is:", ["61.6 L", "33.1 L", "53.1 L", "43.6 L"], "2.75 × 22.4 = 61.6 L."],
      ["A gas sample contains 4.0 g of CH₄ and 2.0 g of He. What is the volume of the sample at STP?", ["17 L", "130 L", "11 L", "30 L", "5.6 L"], "CH₄: 4.0/16 = 0.25 mol، He: 2.0/4.0 = 0.50 mol، المجموع 0.75 × 22.4 = 17 L."],
      ["What volume does 0.500 mol of a gas occupy at STP?", ["11.2 L", "44.8 L", "22.4 L", "0.0223 L"], "0.500 × 22.4 = 11.2 L."],
      ["How many moles of gas are in 44.8 L at STP?", ["2.00 mol", "0.500 mol", "1.00 mol", "1004 mol"], "44.8 ÷ 22.4 = 2.00 mol."],
      ["How many moles of gas are in 5.6 L at STP?", ["0.25 mol", "4.0 mol", "125 mol", "0.50 mol"], "5.6 ÷ 22.4 = 0.25 mol."],
      ["Which conversion factor is used for a gas at STP?", ["22.4 L / 1 mole", "760 L / 1 mole", "273 L / 1 mole", "1 L / 22.4 atm"], "22.4 L = 1 mole gas، ونستخدمه 22.4 L/1 mole أو 1 mole/22.4 L."]
    ],
    dalton: [
      ["Dalton's law of partial pressures is written as ________.", ["PT = P₁ + P₂ + P₃ + …", "P₁V₁ = P₂V₂", "P₁/T₁ = P₂/T₂", "V₁/n₁ = V₂/n₂"], "الضغط الكلي = مجموع الضغوط الجزئية."],
      ["According to Dalton's law, the total pressure of a gas mixture is ________.", ["the sum of the partial pressures of those gases", "the pressure of the heaviest gas", "the average of the partial pressures", "the product of the partial pressures"], "PT = P₁ + P₂ + P₃ + …"],
      ["According to Dalton's law, pressure depends on ________.", ["the total number of gas particles, not on the types of particles", "the type of gas particles only", "the color of the gas", "the mass of each particle only"], "الضغط يعتمد على عدد الجزيئات الكلي، مو نوعها."],
      ["A tank contains helium gas at 490 mmHg, nitrogen gas at 0.75 atm, and neon at 520 torr. What is the total pressure in atm?", ["2.1 atm", "0.55 atm", "1.0 × 10³ atm", "1.5 atm", "1600 atm"], "حول لـ atm: 490/760 = 0.64، 520/760 = 0.68. المجموع 0.64 + 0.75 + 0.68 = 2.1 atm."],
      ["A mixture contains He at 0.40 atm, Ne at 0.35 atm and Ar at 0.25 atm. What is the total pressure?", ["1.00 atm", "0.35 atm", "0.40 atm", "0.035 atm"], "0.40 + 0.35 + 0.25 = 1.00 atm."],
      ["A mixture of N₂ and O₂ has a total pressure of 900 mmHg. If N₂ is 500 mmHg, what is the partial pressure of O₂?", ["400 mmHg", "1400 mmHg", "500 mmHg", "900 mmHg"], "P(O₂) = 900 − 500 = 400 mmHg."],
      ["Gases at 300 mmHg, 200 mmHg and 260 mmHg are mixed. What is the total pressure in atm?", ["1.00 atm", "760 atm", "0.50 atm", "2.00 atm"], "المجموع 760 mmHg = 1.00 atm."]
    ],
    which: [
      ["Which gas law has temperature (T) constant?", ["Boyle's law", "Charles's law", "Gay-Lussac's law", "Dalton's law"], "بقانون بويل الحرارة ثابتة."],
      ["Which gas law has pressure (P) constant and relates V and T?", ["Charles's law", "Boyle's law", "Gay-Lussac's law", "Avogadro's law"], "تشارلز: V و T، والضغط ثابت."],
      ["Which gas law has volume (V) constant and relates P and T?", ["Gay-Lussac's law", "Charles's law", "Boyle's law", "Avogadro's law"], "جايلوساك: P و T، والحجم ثابت."],
      ["Which gas law relates volume and number of moles at constant T and P?", ["Avogadro's law", "Boyle's law", "Dalton's law", "Charles's law"], "أفوجادرو: V و n."],
      ["Which gas law has an inverse relationship?", ["Boyle's law (P and V)", "Charles's law (V and T)", "Gay-Lussac's law (P and T)", "Avogadro's law (V and n)"], "بويل الوحيد اللي علاقته عكسية."],
      ["Which gas law is used for the total pressure of a gas mixture?", ["Dalton's law", "Boyle's law", "Avogadro's law", "Charles's law"], "دالتون للضغوط الجزئية."],
      ["Which gas law combines Boyle's, Charles's and Gay-Lussac's laws?", ["The combined gas law", "Dalton's law", "Avogadro's law", "STP law"], "القانون الموحد للغازات."],
      ["A gas is heated in a rigid (fixed-volume) container. Which law describes the change in pressure?", ["Gay-Lussac's law", "Boyle's law", "Charles's law", "Avogadro's law"], "حجم ثابت + حرارة وضغط = جايلوساك."],
      ["A balloon shrinks when it is cooled at constant pressure. Which law explains this?", ["Charles's law", "Boyle's law", "Gay-Lussac's law", "Dalton's law"], "حجم وحرارة بضغط ثابت = تشارلز."]
    ]
  };
  const LEARN = {
    props: ["الغلاف الجوي: N₂ = 78%، O₂ = 21%، والباقي 1% (أرغون، CO₂، بخار ماء). O₃ يتكون من الأكسجين + الأشعة فوق البنفسجية", "النظرية الحركية: جزيئات صغيرة جدًا، تتحرك بسرعة بخطوط مستقيمة، ما بينها تجاذب ولا تنافر، متباعدة جدًا، وطاقتها الحركية تزيد بزيادة الحرارة", "الحجم V: نفس حجم الوعاء، يقاس باللتر أو المليلتر، ويزيد بزيادة الحرارة (بضغط ثابت)", "الحرارة T: مرتبطة بمتوسط الطاقة الحركية، وتقاس بالكلفن: K = °C + 273", "تزيد الحرارة ← تزيد التصادمات، وتقل ← تقل", "الضغط P: تصادم جزيئات الغاز مع جدران الوعاء", "البارومتر يقيس ضغط الغلاف الجوي كارتفاع عمود الزئبق بالـ mm", "الضغط الجوي: يقل بالارتفاع، و = 1 atm عند سطح البحر"],
    units: ["1 atm = 760 mmHg = 760 Torr (بالضبط)", "1 atm = 29.9 inHg = 14.7 psi", "1 atm = 101 325 Pa = 101.325 kPa", "من mmHg لـ atm: اقسم على 760. ومن atm لـ mmHg: اضرب في 760"],
    boyle: ["P₁ × V₁ = P₂ × V₂", "العلاقة عكسية: يزيد الضغط ← يقل الحجم", "الحرارة وكمية الغاز ثابتين", "الشهيق: الرئة تتمدد ← يقل الضغط ← الهواء يدخل", "الزفير: يقل حجم الرئة ← يزيد الضغط ← الهواء يطلع"],
    charles: ["V₁/T₁ = V₂/T₂", "العلاقة طردية: تزيد الحرارة ← يزيد الحجم", "الضغط وعدد المولات ثابتين", "لازم تحول الحرارة للكلفن: K = °C + 273"],
    gay: ["P₁/T₁ = P₂/T₂", "العلاقة طردية: تزيد الحرارة ← يزيد الضغط", "الحجم وكمية الغاز ثابتين", "الضغط يزيد لأن الجزيئات تضرب الجدران أكثر"],
    comb: ["(P₁ × V₁)/T₁ = (P₂ × V₂)/T₂", "يجمع بويل وتشارلز وجايلوساك", "n ثابت، والحرارة بالكلفن"],
    avo: ["V₁/n₁ = V₂/n₂", "العلاقة طردية: تزيد المولات ← يزيد الحجم", "الحرارة والضغط ثابتين", "حجم 1 مول من الغاز = 22.4 L"],
    stp: ["STP: T = 0 °C = 273 K، و P = 1 atm = 760 mmHg", "عند STP: 1 mole = 22.4 L (الحجم المولاري)", "الحجم = المولات × 22.4، والمولات = الحجم ÷ 22.4"],
    dalton: ["PT = P₁ + P₂ + P₃ + …", "الضغط الكلي = مجموع الضغوط الجزئية", "الضغط يعتمد على عدد الجزيئات الكلي مو نوعها", "قبل الجمع حول كل الضغوط لنفس الوحدة"],
    which: ["بويل: P و V، الحرارة ثابتة، عكسية", "تشارلز: V و T، الضغط ثابت، طردية", "جايلوساك: P و T، الحجم ثابت، طردية", "الموحد: P و V و T، و n ثابت", "أفوجادرو: V و n، الحرارة والضغط ثابتين، طردية", "دالتون: الضغط الكلي = مجموع الضغوط الجزئية"]
  };
  const NAMES = {
    props: 'Properties of Gases', units: 'Pressure Units', boyle: "Boyle's Law", charles: "Charles's Law", gay: "Gay-Lussac's Law",
    comb: 'Combined Gas Law', avo: "Avogadro's Law", stp: 'STP & Molar Volume', dalton: "Dalton's Law", which: 'Which Law?'
  };
  const GROUP = { props: 'gas1', units: 'gas1', which: 'gas1', boyle: 'gas2', charles: 'gas2', gay: 'gas2', comb: 'gas2', avo: 'gas2', stp: 'gas2', dalton: 'gas2' };
  const sections = Object.keys(Q).map(id => ({
    id, name: NAMES[id], group: GROUP[id], learn: LEARN[id], top: id === 'which',
    gen: () => Q[id].map(([q, o, x, a], i) => ({ id: id + i, q, o, a: a === undefined ? 0 : a, x }))
  }));
  const exam = [
    { from: ['props', 'units'], n: 8, label: 'Properties & Units' },
    { from: ['boyle', 'charles', 'gay'], n: 10, label: 'Boyle, Charles, Gay-Lussac' },
    { from: ['comb', 'avo', 'stp', 'dalton'], n: 10, label: 'Combined, Avogadro, STP, Dalton' },
    { from: ['which'], n: 2, label: 'Which Law?' }
  ];
  return { id: 'chem110-ch8', tag: 'k8', short: 'Chem 110', title: 'Chem 110 – Chapter 8: Gases', sub: 'الفصل 8: الغازات، خصائصها وقوانينها', sections, exam, builtIn: true, learnLabel: 'الملخص' };
})();
