package com.example.insightflow;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, Long> {
    // Find reviews that haven't been analyzed yet (sentiment is null)
    List<Review> findBySentimentIsNull();
}