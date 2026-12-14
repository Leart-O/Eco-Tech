# How the calculator works

**1. Input.** The user fills in the form in `index.html` and presses the button. `calculator.js` reads each field with `readNumber()`. Empty fields and negative numbers become 0.

**2. Formula.** For each kind of transport:

> km per week × emission factor × 52 = kg of CO2 per year

- **Car:** we also divide by the number of people in the car.
- **Flights:** flights per year × 1,120 km × flight factor. There is no × 52, because the number is already per year.
- **Total:** we add the four results. The weekly number is the yearly total ÷ 52.

Example: 100 km a week alone in a petrol car = 100 × 0.16152 × 52 = **840 kg a year**.

**3. Level.** We compare the total with the EU average (1,718 kg a year). Less than half is **low**, from half up to the average is **medium**, and more than the average is **high**. The bar is full when the user reaches the average, and the result sign turns green, orange or red.

**4. Tips.** `findBiggest()` finds the source with the most CO2. Then we show the 3 tips for that source from `content.js`.

**5. Moving pictures.** The cars and the CO2 clouds are drawings (SVG) that move with CSS animations. `calculator.js` only writes the level on the page. A low result hides some cars and clouds, and a high result shows more. It is a picture of the level, not an exact measurement. The yellow car is different: it moves when you scroll and shows how far down the page you are.

**To change a factor:** edit the number in `FACTORS` at the top of `calculator.js`.
**To change a tip:** edit the text between the quotation marks in `TIPS` in `content.js`.
Save the file and refresh the page.

## Questions a teacher might ask

1. **What happens if I type a negative number?**
   It counts as 0 and a red message appears, because nobody can travel minus 10 km.

2. **What happens if I leave a field empty?**
   It counts as 0. If everything is empty, the page asks for at least one number.

3. **Where does the number 0.16152 come from?**
   It is the 2026 UK government factor for an average petrol car: about 0.16 kg of CO2 per kilometre.

4. **Why do you divide the car by the number of people, but not the bus?**
   The car factor is for the whole car. The bus factor is already for one passenger.

5. **What if someone types 0 people in the car?**
   `Math.max(1, ...)` changes it to 1. There is always a driver, and we cannot divide by 0.

6. **How do you choose the tips?**
   We look for the biggest source, because a change there saves the most CO2.

7. **Who decided what "low" and "high" mean?**
   We did. The average is from Our World in Data, but "half of the average" is our own limit.

8. **Is the result exact?**
   No, it is an estimate. Real cars and buses are all different. The EU average also includes lorries and vans but not international flights, so the comparison is only a guide.

9. **Is the electric car result true for Kosovo?**
   No, it is too low. It uses UK electricity, which is much cleaner. A World Bank report gives 1.34 kg of CO2 per kWh for Kosovo. With about 0.2 kWh per km, that is around 0.27 kg per km, which is more than a petrol car.

10. **How do the cars move?**
    With a CSS animation called `drive`. It moves each car from one end of the road to the other and then starts again. Each car has a different start time, so they do not all move together.

11. **Why are there two JavaScript files?**
    `content.js` has the texts and `calculator.js` has the logic. We can change a tip without breaking the maths.
