package com.example.Aidemo.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.Aidemo.model.SampleModel;

public interface SampleModelRepository extends JpaRepository<SampleModel, Long> {
}
