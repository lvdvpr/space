package com.with.space.region.mapper;

import java.util.List;
import org.apache.ibatis.annotations.Mapper;

import com.with.space.region.dto.RegionResponse;

@Mapper
public interface RegionMapper {
    List<RegionResponse> searchRegions(String keyword);
}
