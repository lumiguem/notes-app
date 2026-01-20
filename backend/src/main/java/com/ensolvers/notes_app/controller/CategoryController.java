package com.ensolvers.notes_app.controller;

import com.ensolvers.notes_app.dto.CreateCategoryRequest;
import com.ensolvers.notes_app.model.Category;
import com.ensolvers.notes_app.service.CategoryService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
@CrossOrigin(origins = "http://localhost:5173")
public class CategoryController {

    private final CategoryService service;

    public CategoryController(CategoryService service) {
        this.service = service;
    }

    @PostMapping
    public Category create(@RequestBody CreateCategoryRequest request) {
        return service.create(request.getName());
    }

    @GetMapping
    public List<Category> getAll() {
        return service.getAll();
    }
}
