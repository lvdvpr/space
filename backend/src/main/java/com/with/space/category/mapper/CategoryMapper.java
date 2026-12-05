package com.with.space.category.mapper;

import java.util.List;
import org.apache.ibatis.annotations.Mapper;

import com.with.space.category.dto.CategoryResponse;

@Mapper
public interface CategoryMapper {
  List<CategoryResponse> getCategories(Long parentId);
}
