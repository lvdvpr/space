package com.with.space.category.domain;

import java.time.OffsetDateTime;

import org.apache.ibatis.type.Alias;

@Alias("Category")
public class Category {
  private Long categoryId;
  private Long parentId;
  private String categoryName;
  private int sortOrder;
  private String status;
  private OffsetDateTime createdAt;
  private OffsetDateTime updatedAt;
}
