package com.civicpulse.issue;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile; // NEW: Required for file uploads

import java.io.IOException;
import java.util.List;
import java.util.Random;

@RestController
@RequestMapping("/api/issues")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:5174", "http://localhost:5175"}) // Keeping your port fix!
public class IssueController {

    @Autowired
    private IssueRepository issueRepository;

    // NEW: Injecting your new Cloudinary worker
    @Autowired
    private CloudinaryService cloudinaryService;

    // GET: Send all issues to the React Map
    @GetMapping
    public List<Issue> getAllIssues() {
        return issueRepository.findAll();
    }

    // POST: Receive a new issue AND an image from the React Form
    // UPDATE: We must tell Spring to expect "multipart/form-data" instead of just JSON
    @PostMapping(consumes = {"multipart/form-data"})
    public Issue createIssue(
            @RequestPart("issue") Issue issue,
            @RequestPart(value = "image", required = false) MultipartFile image
    ) {

        // 1. If the user attached an image, send it to the cloud!
        if (image != null && !image.isEmpty()) {
            try {
                String secureUrl = cloudinaryService.uploadImage(image);
                issue.setImageUrl(secureUrl); // Attach the new Cloudinary link to our issue
            } catch (IOException e) {
                System.out.println("Image upload failed: " + e.getMessage());
            }
        }

        // 2. Coordinate fallback (Your existing logic)
        if (issue.getLat() == null || issue.getLng() == null) {
            Random rand = new Random();
            issue.setLat(28.6139 + (rand.nextDouble() - 0.5) * 0.05);
            issue.setLng(77.2090 + (rand.nextDouble() - 0.5) * 0.05);
        }

        // 3. Save the issue (now with the image URL attached) to MySQL
        return issueRepository.save(issue);
    }
}