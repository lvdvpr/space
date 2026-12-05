package com.with.space.category.dto;

import org.apache.ibatis.type.Alias;

import lombok.Data;

@Data
@Alias("CategoryResponse")
public class CategoryResponse {
  private Long categoryId;
  private String categoryName;
}