package com.with.space.category.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.with.space.category.dto.CategoryResponse;
import com.with.space.category.mapper.CategoryMapper;

@Service
public class CategoryService {
  
  private final CategoryMapper categoryMapper;

  public CategoryService(CategoryMapper categoryMapper) {
    this.categoryMapper = categoryMapper;
  }

  public List<CategoryResponse> getCategories(Long parentId) {
    return categoryMapper.getCategories(parentId);
  };
}
