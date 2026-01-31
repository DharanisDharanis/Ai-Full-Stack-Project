package com.example.Aidemo.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.example.Aidemo.exception.ResourceNotFoundException;
import com.example.Aidemo.model.SampleModel;
import com.example.Aidemo.repository.SampleModelRepository;

@Service
public class SampleModelServiceImpl implements SampleModelService {

    private final SampleModelRepository repository;

    public SampleModelServiceImpl(SampleModelRepository repository) {
        this.repository = repository;
    }

    @Override
    public SampleModel create(SampleModel model) {
        return repository.save(model);
    }

    @Override
    public SampleModel getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("SampleModel", "id", id));
    }

    @Override
    public List<SampleModel> getAll() {
        return repository.findAll();
    }

    @Override
    public SampleModel update(Long id, SampleModel model) {
        SampleModel existing = repository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("SampleModel", "id", id));

        existing.setName(model.getName());
        return repository.save(existing);
    }

    @Override
    public void delete(Long id) {
        SampleModel existing = repository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("SampleModel", "id", id));

        repository.delete(existing);
    }
}