const demoAccount = {
    name: "Demo User",
    father: "Demo Father",
    dob: "01-01-2000",
    gender: "Female",
    email: "demo@example.com",
    marital: "Unmarried",
    address: "Demo Address",
    city: "Demo City",
    pincode: "123456",
    state: "Demo State",
    religion: "Hindu",
    category: "General",
    income: "Null",
    education: "Graduate",
    occupation: "Student",
    pan: "ABCDE1234F",
    aadhar: "123456789012",
    senior: "No",
    existing: "No",
    accountType: "Saving Account",
    cardNo: "5040936000004184",
    pin: "1234",
    facility: "ATM Card, Internet Banking",
    transactions: [
        { date: new Date().toLocaleString(), mode: "Deposit", amount: 5000 },
        { date: new Date().toLocaleString(), mode: "Withdrawl", amount: 1000 }
    ]
};

const screen = document.getElementById("screen");
let state = loadState();
let activeCard = null;
let signupDraft = {};

function loadState() {
    const stored = localStorage.getItem("atm-web-state");
    if (stored) {
        return JSON.parse(stored);
    }
    const initial = { accounts: [demoAccount] };
    localStorage.setItem("atm-web-state", JSON.stringify(initial));
    return initial;
}

function saveState() {
    localStorage.setItem("atm-web-state", JSON.stringify(state));
}

function moneyBalance(account) {
    return account.transactions.reduce((total, item) => {
        return item.mode === "Deposit" ? total + Number(item.amount) : total - Number(item.amount);
    }, 0);
}

function account() {
    return state.accounts.find(item => item.cardNo === activeCard);
}

function render(html) {
    screen.innerHTML = html;
}

function panel(title, subtitle, body) {
    return `
        <div class="panel">
            <div class="panel-header">
                <div>
                    <h2>${title}</h2>
                    ${subtitle ? `<p>${subtitle}</p>` : ""}
                </div>
            </div>
            <div class="panel-body">${body}</div>
        </div>
    `;
}

function showLogin(message = "") {
    activeCard = null;
    render(panel("Login", "Enter card number and PIN to open the ATM dashboard.", `
        <div class="form-grid">
            <div class="field full">
                <label for="cardNo">Card number</label>
                <input id="cardNo" value="5040936000004184" autocomplete="off">
            </div>
            <div class="field full">
                <label for="pin">PIN</label>
                <input id="pin" type="password" value="1234" autocomplete="off">
            </div>
        </div>
        <div class="actions">
            <button class="btn" onclick="login()">Sign in</button>
            <button class="btn secondary" onclick="showSignup1()">Sign up</button>
            <button class="btn secondary" onclick="resetDemo()">Reset demo</button>
        </div>
        ${message}
    `));
}

function login() {
    const cardNo = document.getElementById("cardNo").value.trim();
    const pin = document.getElementById("pin").value.trim();
    const found = state.accounts.find(item => item.cardNo === cardNo && item.pin === pin);
    if (!found) {
        showLogin(`<div class="message error">Incorrect card number or PIN.</div>`);
        return;
    }
    activeCard = found.cardNo;
    showDashboard();
}

function showSignup1() {
    render(panel("Signup - Page 1", "Personal details", `
        <div class="form-grid">
            ${input("name", "Name")}
            ${input("father", "Father's name")}
            ${input("dob", "Date of birth", "01-01-2000")}
            ${select("gender", "Gender", ["Male", "Female"])}
            ${input("email", "Email address")}
            ${select("marital", "Marital status", ["Married", "Unmarried", "Other"])}
            ${input("address", "Address")}
            ${input("city", "City")}
            ${input("pincode", "Pin code")}
            ${input("stateName", "State")}
        </div>
        <div class="actions">
            <button class="btn" onclick="saveSignup1()">Next</button>
            <button class="btn secondary" onclick="showLogin()">Back</button>
        </div>
    `));
}

function saveSignup1() {
    signupDraft = values(["name", "father", "dob", "gender", "email", "marital", "address", "city", "pincode", "stateName"]);
    showSignup2();
}

function showSignup2() {
    render(panel("Signup - Page 2", "Additional details", `
        <div class="form-grid">
            ${select("religion", "Religion", ["Hindu", "Muslim", "Sikh", "Christian", "Other"])}
            ${select("category", "Category", ["General", "OBC", "SC", "ST", "Other"])}
            ${select("income", "Income", ["Null", "<1,50,000", "<2,50,000", "<5,00,000", "Upto 10,00,000", "Above 10,00,000"])}
            ${select("education", "Education", ["Non-Graduate", "Graduate", "Post-Graduate", "Doctorate", "Others"])}
            ${select("occupation", "Occupation", ["Salaried", "Self-Employed", "Business", "Student", "Retired", "Others"])}
            ${input("pan", "PAN number")}
            ${input("aadhar", "Aadhar number")}
            ${select("senior", "Senior citizen", ["No", "Yes"])}
            ${select("existing", "Existing account", ["No", "Yes"])}
        </div>
        <div class="actions">
            <button class="btn" onclick="saveSignup2()">Next</button>
            <button class="btn secondary" onclick="showSignup1()">Back</button>
        </div>
    `));
}

function saveSignup2() {
    Object.assign(signupDraft, values(["religion", "category", "income", "education", "occupation", "pan", "aadhar", "senior", "existing"]));
    showSignup3();
}

function showSignup3() {
    render(panel("Signup - Page 3", "Account details", `
        <div class="form-grid">
            ${select("accountType", "Account type", ["Saving Account", "Fixed Deposit Account", "Current Account", "Recurring Deposit Account"])}
            ${select("facility", "Services required", ["ATM Card", "Internet Banking", "Mobile Banking", "Email Alerts", "Cheque Book", "E-Statement"])}
        </div>
        <div class="actions">
            <button class="btn" onclick="finishSignup()">Submit</button>
            <button class="btn secondary" onclick="showSignup2()">Back</button>
        </div>
    `));
}

function finishSignup() {
    const cardNo = "50409360" + Math.floor(10000000 + Math.random() * 90000000);
    const pin = String(Math.floor(1000 + Math.random() * 9000));
    const newAccount = {
        ...signupDraft,
        state: signupDraft.stateName,
        accountType: document.getElementById("accountType").value,
        facility: document.getElementById("facility").value,
        cardNo,
        pin,
        transactions: []
    };
    state.accounts.push(newAccount);
    saveState();
    activeCard = cardNo;
    render(panel("Account Created", "Use these credentials for login.", `
        <div class="message">Card Number: ${cardNo}<br>PIN: ${pin}</div>
        <div class="actions">
            <button class="btn" onclick="showDashboard()">Continue to ATM</button>
        </div>
    `));
}

function showDashboard() {
    const user = account();
    render(panel("ATM Transactions", `Welcome, ${user.name}. Balance: Rs ${moneyBalance(user)}`, `
        <div class="dashboard">
            <button class="tile" onclick="showMoneyForm('Deposit')"><span>Add money</span><strong>Deposit</strong></button>
            <button class="tile" onclick="showMoneyForm('Withdrawl')"><span>Enter amount</span><strong>Withdraw</strong></button>
            <button class="tile" onclick="showFastCash()"><span>Quick options</span><strong>Fast Cash</strong></button>
            <button class="tile" onclick="showMiniStatement()"><span>History</span><strong>Mini Statement</strong></button>
            <button class="tile" onclick="showPinChange()"><span>Security</span><strong>PIN Change</strong></button>
            <button class="tile" onclick="showBalance()"><span>Current total</span><strong>Balance Enquiry</strong></button>
        </div>
        <div class="actions">
            <button class="btn warning" onclick="showLogin()">Exit</button>
        </div>
    `));
}

function showMoneyForm(mode, message = "") {
    render(panel(mode === "Deposit" ? "Deposit Money" : "Withdraw Money", "Enter the amount.", `
        <div class="form-grid">
            <div class="field full">
                <label for="amount">Amount</label>
                <input id="amount" type="number" min="1" placeholder="1000">
            </div>
        </div>
        <div class="actions">
            <button class="btn" onclick="saveTransaction('${mode}')">${mode === "Deposit" ? "Deposit" : "Withdraw"}</button>
            <button class="btn secondary" onclick="showDashboard()">Back</button>
        </div>
        ${message}
    `));
}

function saveTransaction(mode, fixedAmount) {
    const user = account();
    const amount = Number(fixedAmount || document.getElementById("amount").value);
    if (!amount || amount <= 0) {
        showMoneyForm(mode, `<div class="message error">Enter a valid amount.</div>`);
        return;
    }
    if (mode !== "Deposit" && moneyBalance(user) < amount) {
        showMoneyForm(mode, `<div class="message error">Insufficient balance.</div>`);
        return;
    }
    user.transactions.push({ date: new Date().toLocaleString(), mode, amount });
    saveState();
    showDashboard();
}

function showFastCash() {
    render(panel("Fast Cash", "Select a quick withdrawal amount.", `
        <div class="dashboard">
            ${[100, 500, 1000, 2000, 5000, 10000].map(amount => `<button class="tile" onclick="saveTransaction('Withdrawl', ${amount})"><span>Withdraw</span><strong>Rs ${amount}</strong></button>`).join("")}
        </div>
        <div class="actions">
            <button class="btn secondary" onclick="showDashboard()">Back</button>
        </div>
    `));
}

function showBalance() {
    render(panel("Balance Enquiry", "", `
        <div class="message">Your current account balance is Rs ${moneyBalance(account())}</div>
        <div class="actions">
            <button class="btn" onclick="showDashboard()">Back</button>
        </div>
    `));
}

function showMiniStatement() {
    const user = account();
    const rows = user.transactions.map(item => `
        <tr>
            <td>${item.date}</td>
            <td>${item.mode}</td>
            <td>Rs ${item.amount}</td>
        </tr>
    `).join("");
    render(panel("Mini Statement", `Card Number: ${user.cardNo.slice(0, 4)}XXXXXXXX${user.cardNo.slice(-4)}`, `
        <table class="statement">
            <thead><tr><th>Date</th><th>Mode</th><th>Amount</th></tr></thead>
            <tbody>${rows || `<tr><td colspan="3">No transactions yet.</td></tr>`}</tbody>
        </table>
        <div class="message">Total Balance: Rs ${moneyBalance(user)}</div>
        <div class="actions">
            <button class="btn" onclick="showDashboard()">Back</button>
        </div>
    `));
}

function showPinChange(message = "") {
    render(panel("PIN Change", "Enter and confirm your new PIN.", `
        <div class="form-grid">
            ${input("newPin", "New PIN", "", "password")}
            ${input("confirmPin", "Re-enter new PIN", "", "password")}
        </div>
        <div class="actions">
            <button class="btn" onclick="changePin()">Change PIN</button>
            <button class="btn secondary" onclick="showDashboard()">Back</button>
        </div>
        ${message}
    `));
}

function changePin() {
    const newPin = document.getElementById("newPin").value.trim();
    const confirmPin = document.getElementById("confirmPin").value.trim();
    if (!newPin || newPin !== confirmPin) {
        showPinChange(`<div class="message error">Entered PIN does not match.</div>`);
        return;
    }
    account().pin = newPin;
    saveState();
    showPinChange(`<div class="message">PIN changed successfully.</div>`);
}

function resetDemo() {
    localStorage.removeItem("atm-web-state");
    state = loadState();
    showLogin(`<div class="message">Demo data reset.</div>`);
}

function input(id, label, value = "", type = "text") {
    return `<div class="field"><label for="${id}">${label}</label><input id="${id}" type="${type}" value="${value}"></div>`;
}

function select(id, label, options) {
    return `<div class="field"><label for="${id}">${label}</label><select id="${id}">${options.map(item => `<option>${item}</option>`).join("")}</select></div>`;
}

function values(ids) {
    return ids.reduce((data, id) => {
        data[id] = document.getElementById(id).value.trim();
        return data;
    }, {});
}

showLogin();
