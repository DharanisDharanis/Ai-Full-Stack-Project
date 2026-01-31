package com.example.Aidemo.service;

import java.util.List;

import com.example.Aidemo.model.SampleModel;

public interface SampleModelService {
    SampleModel create(SampleModel model);
    SampleModel getById(Long id);
    List<SampleModel> getAll();
    SampleModel update(Long id, SampleModel model);
    void delete(Long id);
}
