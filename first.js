
      const zodiacInfo = [
        { sign: "Capricorn", from: [12, 22], to: [1, 19] },
        { sign: "Aquarius", from: [1, 20], to: [2, 18] },
        { sign: "Pisces", from: [2, 19], to: [3, 20] },
        { sign: "Aries", from: [3, 21], to: [4, 19] },
        { sign: "Taurus", from: [4, 20], to: [5, 20] },
        { sign: "Gemini", from: [5, 21], to: [6, 20] },
        { sign: "Cancer", from: [6, 21], to: [7, 22] },
        { sign: "Leo", from: [7, 23], to: [8, 22] },
        { sign: "Virgo", from: [8, 23], to: [9, 22] },
        { sign: "Libra", from: [9, 23], to: [10, 22] },
        { sign: "Scorpio", from: [10, 23], to: [11, 21] },
        { sign: "Sagittarius", from: [11, 22], to: [12, 21] }
      ];
      

 const compliments = [
  "You always wish wellbeing for others, even when they're not kind in return.",
  "Your heart is pure, and you never let others' behavior change your goodness.",
  "You spread positivity even when surrounded by negativity.",
  "Your thoughtful nature shines, no matter how others treat you.",
  "You forgive easily, showing a strength many can't understand.",
  "Your kindness remains steady, even when others falter.",
  "You give love without expecting anything back.",
  "You help those who hurt you, showing true character.",
  "You choose compassion even in difficult situations.",
  "Your empathy is a rare, beautiful gift.",
  "You see the best in people, even when they disappoint you.",
  "Your spirit is gentle, but your strength is unmatched.",
  "You lift others up, even when you feel low yourself.",
  "You inspire others to be better, regardless of how they treat you.",
  "You treat everyone with respect, no matter their words or actions.",
  "Your kindness is a light in the darkest times.",
  "You show understanding when it's the hardest thing to do.",
  "Your forgiveness is courageous and powerful.",
  "You offer support even to those who've let you down.",
  "You never stop caring, even when it's not reciprocated.",
  "You stay true to your values, despite others' negativity.",
  "Your advice is sincere, even for those who've hurt you.",
  "You always hope for the best in people.",
  "Your smile doesn't fade, even when others fail you.",
  "You give your time to those who may not value it.",
  "You remain patient when challenged by hurtful words.",
  "You bring comfort to others, no matter how you're treated.",
  "You see everyone's potential, not just their flaws.",
  "Your generosity continues, regardless of gratitude.",
  "You choose kindness over bitterness.",
  "You nurture relationships even when it's not easy."
];

const planetDirectionReasons = [
  "Your planet’s current direction is causing obstacles in your path.",
  "The alignment of your ruling planet creates challenges in relationships.",
  "A weak planetary position may lead to financial difficulties.",
  "Your planet’s retrograde is stirring confusion in your decisions.",
  "The influence of Mars is triggering conflicts around you.",
  "Saturn’s direction is delaying your progress temporarily.",
  "Venus’ transit could be causing emotional turbulence.",
  "Jupiter’s unfavorable position is restricting your growth.",
  "Mercury’s placement might bring communication issues.",
  "The moon’s shifting phase affects your mental peace.",
  "Uranus’ energy is disrupting your plans unexpectedly.",
  "Neptune’s current position clouds your clarity and focus.",
  "Your ruling planet’s direction challenges your confidence.",
  "A challenging eclipse impacts your health and energy.",
  "The planet’s aspect is influencing stress in your daily life.",
  "Your horoscope indicates planetary opposition causing conflicts.",
  "Transit of Rahu or Ketu is introducing unexpected hurdles.",
  "Your planetary houses show instability causing restlessness.",
  "Planetary shifts create delays in your career path.",
  "The combination of planets affects your motivation negatively.",
  "Your star’s direction is signaling a period of caution and reflection."
];


const victimReasons = [
  "This will cause high damage to your life.",
  "This may lead to emotional instability and regret.",
  "This will create long-term obstacles in your growth.",
  "This could damage important relationships.",
  "This can result in significant financial loss.",
  "This may cause you to lose trust in others.",
  "This might lead to missed opportunities.",
  "This can undermine your self-confidence.",
  "This situation will make you overly dependent on others.",
  "This may result in chronic stress and anxiety.",
  "This could cause a loss of reputation.",
  "This may encourage unhealthy habits.",
  "This might push you away from loved ones.",
  "This could lead to isolation and loneliness.",
  "This will hinder your ability to make wise decisions.",
  "This may foster resentment within you.",
  "This can delay your personal progress.",
  "This might weaken your mental health.",
  "This will put you at risk of manipulation.",
  "This may erode your peace of mind.",
  "This could make you susceptible to betrayal.",
  "This might increase conflicts in your life.",
  "This could make it harder for you to move forward.",
  "This may lead you to repeat past mistakes.",
  "This will affect your social standing.",
  "This situation could compromise your values.",
  "This may reduce your sense of self-worth.",
  "This might throw your routine off track.",
  "This will distract you from your life’s purpose.",
  "This could cause regret that lingers."
];

const bonusTips = [
  "You need to feed stray dogs or poor people to get out of this situation and do better in your life.",
  "Engage in planting trees to attract positive energy and progress.",
  "Help an elderly neighbor with their chores to bring good fortune.",
  "Donate old clothes to those in need to clear obstacles.",
  "Volunteer your time at a shelter for an uplifting change.",
  "Practice meditation daily to restore peace and clarity.",
  "Offer food or water to birds to invite happiness.",
  "Participate in community service to strengthen your destiny.",
  "Give sincere compliments to others to cultivate positivity.",
  "Help a child with their studies to invite wisdom and growth.",
  "Start a gratitude journal to transform your outlook.",
  "Spend quality time with family to restore harmony.",
  "Listen actively to someone's problems to release your own burdens.",
  "Share your skills for free to build karmic rewards.",
  "Practice forgiveness to break negative patterns.",
  "Maintain cleanliness in your surroundings for inner calm.",
  "Offer prayers for others' wellbeing to elevate your spirit.",
  "Support local businesses or artisans to improve your luck.",
  "Avoid gossip and negativity to empower your journey.",
  "Take care of street animals to enhance spiritual growth.",
  "Every day, perform a random act of kindness to improve your destiny."
];

const futurePredictions = [
  "You will earn in millions.",
  "A new opportunity will transform your career.",
  "Unexpected gains will bring financial stability.",
  "You will achieve your dreams against all odds.",
  "Long-standing problems will soon resolve.",
  "Your reputation will soar in your field.",
  "Travel will bring you joy and new experiences.",
  "Relationships will blossom and bring happiness.",
  "You will be recognized for your hard work.",
  "Peace and harmony will fill your home.",
  "Your passion will become your profession.",
  "An influential person will help you succeed.",
  "Unseen blessings are headed your way.",
  "Your family will celebrate an important victory.",
  "A cherished wish will soon be fulfilled.",
  "Luck will favor you in all your endeavors.",
  "Creative projects will receive appreciation.",
  "Unexpected rewards are on your horizon.",
  "Prosperity will follow your every step.",
  "New friendships will enrich your life.",
  "You will discover a hidden talent.",
  "Your health will rapidly improve.",
  "Old wounds will heal, bringing closure.",
  "Support will arrive just when you need it.",
  "Your leadership will inspire many.",
  "You will make a historic achievement soon.",
  "A happy reunion awaits you.",
  "You will receive a life-changing gift.",
  "Your ideas will attract investors.",
  "Inner peace will become your strength.",
  "You will be admired by everyone around you."
];

const button = document.querySelector("button");

button.addEventListener("click", (event) => {
  event.preventDefault();

  const name = document.getElementById("fname").value;
  const sname = document.getElementById("sname").value;
  const date = parseInt(document.getElementById("dob").value);
  const month = parseInt(
    document.getElementById("mob").options[
      document.getElementById("mob").selectedIndex
    ].value
  );
  const year = parseInt(document.getElementById("yob").value);

  let user_zodiac = "";
  for (let i = 0; i < zodiacInfo.length; i++) {
    const z = zodiacInfo[i];
    if (
      (month === z.from[0] && date >= z.from[1]) ||
      (month === z.to[0] && date <= z.to[1])
    ) {
      user_zodiac = z.sign;
      break;
    }
  }

  let index = (name.length * sname.length) % 31;
  const first_massage = compliments[index];

  index = (name.length * date * year) % 21;
  const second_message = planetDirectionReasons[index];

  index = (sname.length * date * month) % 30;
  const third_message = victimReasons[index];

  index = (sname.length * name.length * month) % 21;
  const fourth_message = bonusTips[index];

  index = (year * date * month) % 30;
  const fiffth_message = futurePredictions[index];

  const result = document.getElementById("result");
  result.innerHTML = `
    Hello ${name} ${sname}<br>
    According to your DOB: ${date}-${month}-${year}<br>
    Zodiac Sign: ${user_zodiac}<br>
    ${first_massage} but ${second_message}<br>
    ${third_message}<br>
    Tips: ${fourth_message}<br>
    Future Prediction: ${fiffth_message}
  `;
});
