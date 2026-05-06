package com.example.insightflow;

import org.springframework.web.bind.annotation.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class DashboardController {

    private final ReviewRepository repository;
    private final AnalysisService analysisService;

    public DashboardController(ReviewRepository repository, AnalysisService analysisService) {
        this.repository = repository;
        this.analysisService = analysisService;
    }

    @GetMapping("/reviews")
    public List<Review> getAllReviews() {
        return repository.findAll();
    }

    @PostMapping("/analyze")
    public String triggerAnalysis() {
        return analysisService.processReviews();
    }

    @Bean
    CommandLineRunner initDatabase(ReviewRepository repo) {
        return args -> {
            if(repo.count() == 0) {
                // BUG REPORTS
                repo.save(new Review("The app crashes immediately when I try to upload a 4MB file."));
                repo.save(new Review("Login button is unresponsive on Safari browser."));
                repo.save(new Review("Notifications are delayed by 20 minutes. Very annoying."));
                repo.save(new Review("I can't reset my password, the link gives a 404 error."));
                repo.save(new Review("The search bar overlaps with the profile icon on mobile."));

                // FEATURE REQUESTS
                repo.save(new Review("Please add a Dark Mode! My eyes hurt at night."));
                repo.save(new Review("It would be great if we could export reports to PDF."));
                repo.save(new Review("We need Google Calendar integration asap."));
                repo.save(new Review("Can you allow multiple users to edit the same doc?"));
                repo.save(new Review("Add support for French and Spanish languages please."));

                // PRICING FEEDBACK
                repo.save(new Review("The Pro plan is way too expensive for a small team."));
                repo.save(new Review("Billing is confusing, I got charged twice this month."));
                repo.save(new Review("Great value for money compared to competitors."));
                repo.save(new Review("I wish there was a student discount available."));
                
                // OTHER / PRAISE
                repo.save(new Review("Customer support was super helpful and solved my issue in minutes."));
                repo.save(new Review("Best UI I have seen in a SaaS product. Very clean."));
                repo.save(new Review("I've been using this for 2 years and I love it."));
                repo.save(new Review("The documentation is a bit hard to understand."));
                repo.save(new Review("Setup was incredibly easy, took me 5 minutes."));
                
                System.out.println("--- 20 DUMMY REVIEWS INSERTED ---");
            }
        };
    }
}