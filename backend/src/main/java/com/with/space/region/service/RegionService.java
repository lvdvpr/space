package com.with.space.region.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.with.space.region.dto.RegionResponse;
import com.with.space.region.mapper.RegionMapper;

@Service
public class RegionService {
    
    private final RegionMapper regionMapper;

    public RegionService(RegionMapper regionMapper) {
        this.regionMapper = regionMapper;
    }

    public List<RegionResponse> searchRegions(String keyword) {
        String trimmedKeyword = keyword.trim();

        if (trimmedKeyword.isEmpty()) {
            return List.of();
        }
    
        return regionMapper.searchRegions(trimmedKeyword);
    }
}
