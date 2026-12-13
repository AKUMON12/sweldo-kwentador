// ==========================================
// 1. DEFAULT RATE & ALLOWANCE CONSTANTS
// (Daily rate and tax deduction are user-configurable per calculation)
// ==========================================
const DEFAULT_DAILY_RATE = 597.70; // Default starting daily rate (can be edited above)
const RICE_ALLOWANCE = 2000.00;    // Added only on the 30th payout
const OT_RATE = 93.30;             // Hourly overtime rate

// Grab references to our HTML input boxes, buttons, and output text
const dailyRateInput = document.getElementById('dailyRate');

const dates15Input = document.getElementById('dates15');
const tax15Input = document.getElementById('tax15');
const ot15Input = document.getElementById('ot15');

const dates30Input = document.getElementById('dates30');
const tax30Input = document.getElementById('tax30');
const ot30Input = document.getElementById('ot30');

const resetBtn = document.getElementById('resetBtn');
const loadSampleBtn = document.getElementById('loadSampleBtn');
const result15Display = document.getElementById('result15');
const result30Display = document.getElementById('result30');
const resultTotalDisplay = document.getElementById('resultTotal');

// ==========================================
// 2. MOBILE & DESKTOP DATE INPUT SANITIZER + AUTO-COMMA
// Fixes mobile virtual keyboards where keydown event.key is "Unidentified",
// strips any letters/symbols (allows digits, commas, spaces only),
// and converts space presses into ", ".
// ==========================================
function handleDateListInput(event) {
    const inputEl = event.target;
    const rawVal = inputEl.value;

    // 1. Strip everything except digits (0-9), commas, and spaces (blocks letters/symbols)
    let cleaned = rawVal.replace(/[^0-9,\s]/g, '');

    // 2. Check if the user just typed a space (works on both mobile IME & desktop keyboards)
    const typedSpace =
        event.inputType === 'insertText' &&
        (event.data === ' ' || /\s$/.test(cleaned));

    // 3. Extract existing numbers so formatting stays consistent
    const numbers = cleaned.match(/\d+/g) || [];

    if (numbers.length === 0) {
        inputEl.value = '';
    } else if (typedSpace) {
        // User pressed Space after a number -> join all numbers with ", " and add trailing ", "
        inputEl.value = numbers.join(', ') + ', ';
    } else {
        // User is typing digits or backspacing -> preserve trailing ", " only if user didn't delete it
        const hadTrailingCommaSpace = /,\s*$/.test(cleaned) && event.inputType !== 'deleteContentBackward';
        inputEl.value = numbers.join(', ') + (hadTrailingCommaSpace ? ', ' : '');
    }

    // Recalculate salary immediately
    calculateSalary();
}

// ==========================================
// 2B. NUMERIC-ONLY & AUTO-REMOVE ZERO HANDLER
// Applies to Daily Rate, Tax Deduction, and Overtime:
// - Blocks letters and symbols (allows digits and a single decimal point)
// - Automatically clears leading "0" when typing a new number
// ==========================================
function handleDecimalNumericInput(event) {
    const inputEl = event.target;
    let val = inputEl.value;

    // 1. Strip any character that isn't a digit or decimal point
    val = val.replace(/[^0-9.]/g, '');

    // 2. Ensure at most one decimal point exists
    const parts = val.split('.');
    if (parts.length > 2) {
        val = parts[0] + '.' + parts.slice(1).join('');
    }

    // 3. Auto-remove leading zero (e.g., "05" -> "5", "00" -> "0"), while keeping "0." intact
    if (val.length > 1 && val.startsWith('0') && val[1] !== '.') {
        val = val.replace(/^0+/, '') || '0';
    }

    inputEl.value = val;

    // Recalculate salary immediately
    calculateSalary();
}

// ==========================================
// 3. COUNT VALID DUTY DAYS
// ==========================================
function countDutyDays(inputString) {
    // Split the text by commas (e.g., "26, 27, " becomes ["26", " 27", " "])
    const parts = inputString.split(',');
    
    // Filter out empty spaces and keep only actual numbers
    const validDates = parts.filter(item => {
        const trimmed = item.trim();
        return trimmed !== '' && !isNaN(trimmed);
    });

    // Return the total count of duty days entered
    return validDates.length;
}

// ==========================================
// 4. MAIN SALARY CALCULATION LOGIC
// ==========================================
function calculateSalary() {
    // Read the user-entered daily rate (defaults to 0 if blank or invalid)
    const dailyRate = parseFloat(dailyRateInput.value) || 0;

    // --- 15th Day Calculation ---
    const days15 = countDutyDays(dates15Input.value);
    const tax15 = parseFloat(tax15Input.value) || 0;      // Custom user tax for 15th cutoff
    const otHours15 = parseFloat(ot15Input.value) || 0;   // Default to 0 if empty
    
    let salary15 = 0;
    // Only compute if at least 1 duty day or OT hour is entered
    if (days15 > 0 || otHours15 > 0) {
        const raw15 = (days15 * dailyRate) + (otHours15 * OT_RATE) - tax15;
        salary15 = Math.max(0, raw15); // Prevent negative payout display
    }

    // --- 30th Day Calculation ---
    const days30 = countDutyDays(dates30Input.value);
    const tax30 = parseFloat(tax30Input.value) || 0;      // Custom user tax for 30th cutoff
    const otHours30 = parseFloat(ot30Input.value) || 0;
    
    let salary30 = 0;
    // Only compute if at least 1 duty day or OT hour is entered
    if (days30 > 0 || otHours30 > 0) {
        const raw30 = (days30 * dailyRate) + RICE_ALLOWANCE + (otHours30 * OT_RATE) - tax30;
        salary30 = Math.max(0, raw30); // Prevent negative payout display
    }

    // Combined total across both pay periods
    const totalSalary = salary15 + salary30;

    // --- Format numbers with commas (e.g., 5,987.2) and display ---
    result15Display.textContent = formatMoney(salary15);
    result30Display.textContent = formatMoney(salary30);
    resultTotalDisplay.textContent = formatMoney(totalSalary);
}

// Helper function to format numbers with thousand-separators
function formatMoney(amount) {
    return amount.toLocaleString('en-PH', {
        minimumFractionDigits: 1,
        maximumFractionDigits: 2
    });
}

// Helper function to fill the form with the sample sheet data so users can see it in action
function loadSampleData() {
    dailyRateInput.value = '597.70';

    dates15Input.value = '26, 27, 28, 1, 2, 3, 4, 5, 7, 9, 10';
    tax15Input.value = '587.50';
    ot15Input.value = '0';

    dates30Input.value = '11, 12, 14, 15, 16, 17, 18, 21, 22, 23';
    tax30Input.value = '587.50';
    ot30Input.value = '1';

    calculateSalary();
}

// Helper function to reset all inputs back to default state
function resetCalculator() {
    dailyRateInput.value = DEFAULT_DAILY_RATE.toFixed(2);

    dates15Input.value = '';
    tax15Input.value = '0';
    ot15Input.value = '0';

    dates30Input.value = '';
    tax30Input.value = '0';
    ot30Input.value = '0';

    calculateSalary();
    dates15Input.focus();
}

// ==========================================
// 5. EVENT LISTENERS (MOBILE + DESKTOP SAFE)
// ==========================================
// Handle date lists via 'input' event (works reliably on Android/iOS virtual keyboards & desktop)
dates15Input.addEventListener('input', handleDateListInput);
dates30Input.addEventListener('input', handleDateListInput);

// Enforce numeric-only + auto-clear zero on Daily Rate, Tax, and Overtime fields
dailyRateInput.addEventListener('input', handleDecimalNumericInput);
tax15Input.addEventListener('input', handleDecimalNumericInput);
ot15Input.addEventListener('input', handleDecimalNumericInput);
tax30Input.addEventListener('input', handleDecimalNumericInput);
ot30Input.addEventListener('input', handleDecimalNumericInput);

// Fill sample data or clear all fields
loadSampleBtn.addEventListener('click', loadSampleData);
resetBtn.addEventListener('click', resetCalculator);