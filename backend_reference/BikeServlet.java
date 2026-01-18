package com.knowbike.controller;

import java.io.IOException;
import java.io.PrintWriter;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import javax.servlet.ServletException;
import javax.servlet.annotation.WebServlet;
import javax.servlet.http.HttpServlet;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import com.google.gson.Gson; // Assuming Gson for JSON conversion

@WebServlet("/api/bikes")
public class BikeServlet extends HttpServlet {
    
    // Database credentials
    private static final String DB_URL = "jdbc:mysql://localhost:3306/knowbike_db";
    private static final String USER = "root";
    private static final String PASS = "password";

    @Override
    protected void doGet(HttpServletRequest request, HttpServletResponse response) 
            throws ServletException, IOException {
        
        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        
        String brandFilter = request.getParameter("brand");
        
        try (PrintWriter out = response.getWriter()) {
            Class.forName("com.mysql.cj.jdbc.Driver");
            
            try (Connection conn = DriverManager.getConnection(DB_URL, USER, PASS)) {
                String sql = "SELECT * FROM bikes";
                if (brandFilter != null && !brandFilter.isEmpty()) {
                    sql += " WHERE brand = ?";
                }
                
                PreparedStatement stmt = conn.prepareStatement(sql);
                if (brandFilter != null && !brandFilter.isEmpty()) {
                    stmt.setString(1, brandFilter);
                }
                
                ResultSet rs = stmt.executeQuery();
                
                // Note: In a real app, you would map RS to a List<Bike> object
                // and then serialize that list to JSON.
                // Here we just mock the output for demonstration structure.
                out.print("["); 
                boolean first = true;
                while (rs.next()) {
                    if (!first) out.print(",");
                    out.print(String.format(
                        "{\"id\":%d, \"name\":\"%s\", \"price\":\"%s\", \"brand\":\"%s\"}",
                        rs.getInt("id"),
                        rs.getString("name"),
                        rs.getString("price"),
                        rs.getString("brand")
                    ));
                    first = false;
                }
                out.print("]");
            }
        } catch (Exception e) {
            e.printStackTrace();
            response.setStatus(500);
        }
    }

    @Override
    protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
        // Handle adding new bikes
    }
}
