package com.ensolvers.notes_app.service;

import com.ensolvers.notes_app.model.Category;
import com.ensolvers.notes_app.repository.CategoryRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CategoryService {

    private final CategoryRepository repository;

    public CategoryService(CategoryRepository repository) {
        this.repository = repository;
    }

    public Category create(String name) {
        String normalized = name.trim().toLowerCase();

        if (normalized.isEmpty()) {
            throw new IllegalArgumentException("Category name is required");
        }

        return repository.findByName(normalized)
                .orElseGet(() -> {
                    Category category = new Category();
                    category.setName(normalized);
                    return repository.save(category);
                });
    }

    public List<Category> getAll() {
        return repository.findAll();
    }

    public Category getById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found"));
    }
}
