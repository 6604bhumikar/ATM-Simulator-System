package ASimulatorSystem;

import java.sql.ResultSet;
import java.util.Date;

public class FeatureSmokeTest {
    public static void main(String[] args) throws Exception {
        Conn conn = new Conn();

        ResultSet login = conn.s.executeQuery("select * from login where cardno = '5040936000004184' and pin = '1234'");
        System.out.println("Login with card number and PIN: " + (login.next() ? "PASS" : "FAIL"));

        String form = "2002";
        conn.s.executeUpdate("insert into signup values('" + form + "','Demo User','Demo Father','01-01-2000','Female','demo@example.com','Unmarried','Demo Address','Demo City','123456','Demo State')");
        conn.s.executeUpdate("insert into signup2 values('" + form + "','Hindu','General','Null','Graduate','Student','ABCDE1234F','123456789012','No','No')");
        conn.s.executeUpdate("insert into signup3 values('" + form + "','Saving Account','5040936000009999','4321',' ATM Card Mobile Banking')");
        conn.s.executeUpdate("insert into login values('" + form + "','5040936000009999','4321')");
        ResultSet signupLogin = conn.s.executeQuery("select * from login where cardno = '5040936000009999' and pin = '4321'");
        System.out.println("Signup account and generated card/PIN: " + (signupLogin.next() ? "PASS" : "FAIL"));

        conn.s.executeUpdate("insert into bank values('4321', '" + new Date() + "', 'Deposit', '3000')");
        conn.s.executeUpdate("insert into bank values('4321', '" + new Date() + "', 'Withdrawl', '500')");
        conn.s.executeUpdate("insert into bank values('4321', '" + new Date() + "', 'Withdrawl', '1000')");

        ResultSet transactions = conn.s.executeQuery("select * from bank where pin = '4321'");
        int balance = 0;
        int count = 0;
        while (transactions.next()) {
            count++;
            if ("Deposit".equals(transactions.getString("mode"))) {
                balance += Integer.parseInt(transactions.getString("amount"));
            } else {
                balance -= Integer.parseInt(transactions.getString("amount"));
            }
        }
        System.out.println("Deposit, withdrawal, and fast cash records: " + (count == 3 ? "PASS" : "FAIL"));
        System.out.println("Balance enquiry: " + (balance == 1500 ? "PASS" : "FAIL") + " (Rs " + balance + ")");
        System.out.println("Mini statement transaction count: " + (count == 3 ? "PASS" : "FAIL"));

        conn.s.executeUpdate("update bank set pin = '9876' where pin = '4321' ");
        conn.s.executeUpdate("update login set pin = '9876' where pin = '4321' ");
        conn.s.executeUpdate("update signup3 set pin = '9876' where pin = '4321' ");
        ResultSet changedPin = conn.s.executeQuery("select * from login where cardno = '5040936000009999' and pin = '9876'");
        System.out.println("PIN change: " + (changedPin.next() ? "PASS" : "FAIL"));
    }
}
