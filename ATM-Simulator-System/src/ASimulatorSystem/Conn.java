package ASimulatorSystem;

import java.sql.*;  

public class Conn{
    Connection c;
    Statement s;
    public Conn(){  
        try{  
            try {
                Class.forName("com.mysql.cj.jdbc.Driver");
            } catch (ClassNotFoundException ex) {
                Class.forName("com.mysql.jdbc.Driver");
            }
            c =DriverManager.getConnection("jdbc:mysql://localhost:3306/bankmanagementsystem","root","root");
            s =c.createStatement(); 
        }catch(Exception e){
            System.out.println("Database connection failed: " + e.getMessage());
            System.out.println("Make sure MySQL is running, the Connector/J driver is on the classpath, and the bankmanagementsystem database exists.");
            System.out.println("Starting built-in demo database instead.");
            s = DemoDatabase.createStatement();
        }  
    }  
}  
