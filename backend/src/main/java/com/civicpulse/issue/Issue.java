package com.civicpulse.issue;

import jakarta.persistence.*;
import com.civicpulse.auth.User;

@Entity
@Table(name = "issues")
public class Issue {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String category;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String status = "Open"; // Default status when created

    // Coordinates for the map
    private Double lat;
    private Double lng;

    // Add this right below private Double lng;
    private String imageUrl;

    // Add these at the very bottom with your other getters/setters:
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    // --- NEW: The Database Bridge! ---
    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    // Getters and Setters (Standard Java boilerplate)
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public Double getLat() { return lat; }
    public void setLat(Double lat) { this.lat = lat; }
    public Double getLng() { return lng; }
    public void setLng(Double lng) { this.lng = lng; }

    // --- NEW: Getter and Setter for User ---
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
}