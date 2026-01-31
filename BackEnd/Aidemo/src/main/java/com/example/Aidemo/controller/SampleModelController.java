package com.example.Aidemo.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.Aidemo.model.SampleModel;
import com.example.Aidemo.service.SampleModelService;

@RestController
@RequestMapping("/api/models")
public class SampleModelController {

    @Autowired
    private SampleModelService service;

    @PostMapping
    public ResponseEntity<SampleModel> create(@RequestBody SampleModel model) {
        return ResponseEntity.ok(service.create(model));
    }

    @GetMapping("/{id}")
    public ResponseEntity<SampleModel> getById(@PathVariable Long id) {
        return ResponseEntity.ok(service.getById(id));
    }

    @GetMapping
    public ResponseEntity<List<SampleModel>> getAll() {
        return ResponseEntity.ok(service.getAll());
    }

    @PutMapping("/{id}")
    public ResponseEntity<SampleModel> update(@PathVariable Long id, @RequestBody SampleModel model) {
        return ResponseEntity.ok(service.update(id, model));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }
}
