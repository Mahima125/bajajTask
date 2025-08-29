const express = require('express');
const app = express();

app.use(express.json());

app.post('/bfhl', (req, res) => {
  try {
    const { data } = req.body;
    
    if (!data || !Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        error: "Invalid input. 'data' must be an array."
      });
    }

    // Initialize arrays
    const numbers = [];
    const alphabets = [];
    const specialChars = [];
    
    data.forEach(item => {
      const strItem = String(item);
      
      if (!isNaN(strItem) && strItem.trim() !== '') {
        numbers.push(strItem);
      } 
      else if (/^[a-zA-Z]+$/.test(strItem)) {
        alphabets.push(strItem);
      }
      else {
        specialChars.push(strItem);
      }
    });

    const evenNumbers = numbers.filter(num => parseInt(num) % 2 === 0).map(String);
    const oddNumbers = numbers.filter(num => parseInt(num) % 2 !== 0).map(String);
    const sum = numbers.reduce((acc, num) => acc + parseInt(num || 0), 0).toString();

    const uppercaseAlphabets = alphabets.map(char => char.toUpperCase());

    let concatString = '';
    const allAlphabetChars = alphabets.join('').split('').reverse();
    
    for (let i = 0; i < allAlphabetChars.length; i++) {
      if (i % 2 === 0) {
        concatString += allAlphabetChars[i].toUpperCase();
      } else {
        concatString += allAlphabetChars[i].toLowerCase();
      }
    }

    res.json({
      is_success: true,
      user_id: "mahima_dhawan_02072004", 
      email: "mahima.dhawan2022@vitstudent.ac.in", 
      roll_number: "22BIT0255", 
      even_numbers: evenNumbers,
      odd_numbers: oddNumbers,
      alphabets: uppercaseAlphabets,
      special_characters: specialChars,
      sum: sum,
      concat_string: concatString
    });
    
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({
      is_success: false,
      error: "Internal server error"
    });
  }
});

// Export for Vercel
module.exports = app;