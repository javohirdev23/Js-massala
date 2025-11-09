// ====================================
// ============ 1-masala ==============
// ====================================
// ----Masala sharti-----
// Foydalanuvchi prompt orqali bir son kiritadi. Agar son 10 ga teng bo'lsa,
//  "To'g'ri son!" deb alert chiqaring, aks holda "Boshqa son kiritdingiz!"
//  deb alert chiqaring.

//let num = +prompt("sonni kiriting:");
//if (num == 10) console.log("To'g'ri son!");
//else console.log("Boshqa son kiritingiz!");

// Tushuntirish
// Bu yerda malum bir soni kiritish kerak bolgan kode yozildi yani promtga 10 sonini kiritsa To'g'ri son
// deb alert chiqadi Buning uchun Let ichiga num nomida prompt yozdim va if elementi bilan 10 sonnini kiritsa togri son aks xolatda notogri son kiritingiz deb alert chiqaradigan kod yozdim

// ====================================
// ============ 2-masala ==============
// ====================================
// ----Masala sharti-----
// Foydalanuvchi prompt orqali "ha" yoki "yo'q" deb kiritadi. Agar "ha" kiritilgan bo'lsa, "Ruxsat bor!" deb alert chiqaring, aks holda "Ruxsat yo'q!" deb alert chiqaring.

//let acsses = prompt("ha yoki yoq");
//if (acsses == "ha") console.log("Ruxsat bor!");
//else console.log("Ruxsat  yoq!");

// Tushuntirish
// Kimdandir ruxsat olganga oxshab bunda ham shunday let ozgaruvchisi ichida ha yoki yoq degan prompt ochamiz va unga qiymat beramiz if else tagida ha bolsa "ruxsat bor yoq bo'lsa "ruxsat yoq" va bu oxshadi yani ha deb kiritsa ruxsat bor! deb chiqadi yoq deb kiritilsa Ruxsat yoq deb alert chiqadi.

// ====================================
// ============ 3-masala ==============
// ====================================
// ----Masala sharti-----
// Foydalanuvchi prompt orqali bir son kiritadi. Agar son 0 dan katta va 100 dan kichik bo'lsa, "Yaxshi diapazon!" deb alert chiqaring, aks holda "Diapazon tashqarisida!" deb alert chiqaring.

//let deg = +prompt("Sonni kiriting");
//if (deg > 0 && deg < 100) console.log("Yaxshi diapazon!");
//else console.log("Diapazon tashqarisida!");

// Tushuntirish
// men buni termometr misolida yaratim yani 0 va 100m orasida yaxshi diapazon 100 dan yuqorisida diapazondan tashqarida men buni tekshirib kordim alertlari togri chiqayapti!

// ====================================
// ============ 4-masala ==============
// ====================================
// ----Masala sharti-----
// Foydalanuvchi prompt orqali bir so'z kiritadi. Agar so'z uzunligi 5 dan katta bo'lsa, "Uzoq so'z!" deb alert chiqaring, aks holda "Qisqa so'z!" deb alert chiqaring.

//let word = prompt("So'zni kiriting");
//if (word.length > 5) alert("Uzoq so'z!");
//else alert("Qisqa so'z!");

// Tushuntirish
// bu yerda eng xatto chiqishini sababi man word ushun berayotkan ekanman boshida lekin keyin togri chiqmagani uchun word.length yani soz uznunligini ishlatim va hamasi joyida ishlayapti!

// ====================================
// ============ 5-masala ==============
// ====================================
// ----Masala sharti-----
// Foydalanuvchi prompt orqali bir son kiritadi. Agar son juft bo'lsa, "Juft son!" deb alert chiqaring, aks holda "Toq son!" deb alert chiqaring.

//let num2 = +prompt("Soni kiriting");
//if (num2 % 2 === 0) console.log("Juft son!");
//else console.log("Toq son!");

// Tushuntirish
// Hop bu yerda oldingi massalalarda qilinganday vazifalar qilindi num2 % 2 ===0 bu shuni anglat juft soni 2 ga bolganda qoldiqsiz bolinadi shuning uchun 0 qoyiladi agar 1 bolganda toq son hissoblanardi. hozir bu yerda juft son kiritsa juft son toq son kiritsa toq deb alert chiqadi

// ====================================
// ============ 6-masala ==============
// ====================================
// ----Masala sharti-----
// Foydalanuvchi prompt orqali bir son kiritadi. Agar son 0 bo'lsa, "Nol kiritdingiz!" deb alert chiqaring, aks holda "Nol emas!" deb alert chiqaring.

//let son2 = +prompt("0 sonini kiriting");
//if (son2 == 0) console.log("Nol kiritdingiz!");
//else console.log("Nol emas!");

// Tushuntirish
// bu tepada korgan masalamizga oxshaydi yani malum bir son yani 0 ni kiritsagina 0 deydi aks holda nol emas deydi

// ====================================
// ============ 7-masala =============
// ====================================
// ----Masala sharti-----
// Foydalanuvchi prompt orqali bir so'z kiritadi. Agar so'z "salom" bo'lsa, "Salom, dunyo!" deb alert chiqaring, aks holda "Boshqa so'z kiritdingiz!" deb alert chiqaring.

//let dunyo = prompt("salom dunyo");
//if (dunyo === "salom") console.log("Salom, dunyo!");
//else console.log("Boshqa so'z kiritdingiz!");

// Tushuntirish
// Bu yerda prompt  ga faqat salom deb kiritilsa salom dunyo degan alert chiqadi boshqa sozlar kiritsa boshqa soz kiritingiz deydi va salom dunyo chiqmaydi

// ====================================
// ============ 8-masala =============
// ====================================
// ----Masala sharti-----
// Foydalanuvchi prompt orqali ikkita son kiritadi. Agar birinchi son ikkinchisidan katta bo'lsa, "Birinchi son katta!" deb alert chiqaring, aks holda "Ikkichi son katta yoki teng!" deb alert chiqaring.

//let number = +prompt("Birinchi soni kiriting");
//let number2 = +prompt("Ikkinchi soni kiriting");
//if (number >= number2) console.log("Birinchi son katta!");
//else console.log("Ikkichi son katta yoki teng!");

// Tushuntirish
// buni shunchaki taqoslagich deb atasak boladi chunki bunga 2 ta prompt bor va ikkta son kiritamiz qaysi biri kattaligini aniqlab beradi

// ====================================
// ============ 9-masala =============
// ====================================
// ----Masala sharti-----
// Foydalanuvchi prompt orqali yoshini va ismini kiritadi. Agar yosh 18 dan katta va ism "Ali" bo'lsa, "Xush kelibsiz, Ali!" deb alert chiqaring, aks holda "Kirish taqiqlanadi!" deb alert chiqaring.

//let age = +prompt("Yoshingizni kiriting", 18);
//let name = prompt("Ismingizni kiriting");
//if (age >= 18 && name === "Ali") console.log("Xush kelibsiz, Ali!");
//else console.log("Kirish taqiqlanadi!");

// Tushuntirish
// Bunday kode koproq 18 yoshdan kattalar va cheklov qoyilgan saytlar uchun ayni mudo yani har bir inson uchun profil boladi yoshi va ismini kiritadi va hush kelibsiz! degan habar chiqadi

// ====================================
// ============ 10-masala =============
// ====================================
// ----Masala sharti-----
// Foydalanuvchi prompt orqali bir son kiritadi. Agar son 10 dan kichik yoki 100 dan katta bo'lsa, "Chegaradan tashqarida!" deb alert chiqaring, aks holda "Chegara ichida!" deb alert chiqaring.

let son1 = +prompt("Sonni kiriting");

if (son1 < 10 || son1 > 100) console.log("Chegaradan tashqarida!");
else console.log("Chegara ichida!");

// Tushuntirish
// buni 10 va 100 sonlari orasidagi sonlar uchun baxt makoni deb atash mumkun yani 10 va 100 sonlari orasidagi sonlarni yozadigan bosak chegara ichida deydi aks holda chegaradan tashqarida deydi!

