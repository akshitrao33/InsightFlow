package com.example.insightflow;

import jakarta.persistence.*;

@Entity
public class Review {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(length = 2000)
    private String content;

    private String sentiment; // POSITIVE, NEGATIVE, NEUTRAL
    private String category;  // BUG, FEATURE, PRICING, OTHER

    public Review() {}

    public Review(String content) {
        this.content = content;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    public String getSentiment() { return sentiment; }
    public void setSentiment(String sentiment) { this.sentiment = sentiment; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
}