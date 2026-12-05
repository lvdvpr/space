package com.with.space.category.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.with.space.category.dto.CategoryResponse;
import com.with.space.category.service.CategoryService;

@RestController
public class CategoryController {

    private final CategoryService categoryService;

    public CategoryController(CategoryService categoryService) {
        this.categoryService = categoryService;
    }

    @GetMapping("/api/categories")
    public List<CategoryResponse> getCategories(@RequestParam(name = "parentId", required = false) Long parentId) {
        return categoryService.getCategories(parentId);
    }
}