package com.example.insightflow;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class AnalysisService {

    private final ReviewRepository repository;
    private final ChatClient chatClient;

    public AnalysisService(ReviewRepository repository, ChatClient.Builder builder) {
        this.repository = repository;
        this.chatClient = builder.build();
    }

    public String processReviews() {
        // 1. Get reviews that have no tags
        List<Review> newReviews = repository.findBySentimentIsNull();
        
        System.out.println("Found " + newReviews.size() + " reviews to analyze.");

        for (Review review : newReviews) {
            // 2. Ask AI to tag them
            String prompt = "Analyze this review: \"" + review.getContent() + "\"\n" +
                    "Return ONLY this format: SENTIMENT|CATEGORY\n" +
                    "Sentiment options: POSITIVE, NEGATIVE, NEUTRAL\n" +
                    "Category options: BUG, FEATURE, PRICING, OTHER\n" +
                    "Example: NEGATIVE|BUG";

            try {
                String response = chatClient.prompt().user(prompt).call().content();
                
                // 3. Clean and Save response
                String[] parts = response.split("\\|");
                if(parts.length == 2) {
                    review.setSentiment(parts[0].trim().toUpperCase());
                    review.setCategory(parts[1].trim().toUpperCase());
                    repository.save(review);
                }
            } catch (Exception e) {
                System.out.println("Error analyzing review ID: " + review.getId());
            }
        }
        return "Analyzed " + newReviews.size() + " reviews.";
    }
}