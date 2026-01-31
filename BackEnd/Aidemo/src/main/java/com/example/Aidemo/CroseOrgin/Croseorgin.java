package com.example.Aidemo.CroseOrgin;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.Aidemo.model.SampleModel;
import com.example.Aidemo.repository.SampleModelRepository;

@RestController
@RequestMapping("/api/sample")
@CrossOrigin(origins = "http://localhost:5173") // React dev server
public class Croseorgin {

    private final SampleModelRepository repository;

    public Croseorgin(SampleModelRepository repository) {
        this.repository = repository;
    }

    // Save user
    @PostMapping("/save")
    public ResponseEntity<SampleModel> saveSample(@RequestBody SampleModel sample) {
        SampleModel saved = repository.save(sample);

        // Log to console
        System.out.println("=== New User Registered ===");
        System.out.println("ID: " + saved.getId());
        System.out.println("Name: " + saved.getName());
        System.out.println("Email: " + saved.getEmail());
        System.out.println("===========================");

        return ResponseEntity.ok(saved);
    }

    // Get all users
    @GetMapping("/all")
    public ResponseEntity<List<SampleModel>> getAllSamples() {
        List<SampleModel> list = repository.findAll();
        return ResponseEntity.ok(list);
    }
}
