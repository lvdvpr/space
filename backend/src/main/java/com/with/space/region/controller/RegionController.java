package com.with.space.region.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.with.space.region.dto.RegionResponse;
import com.with.space.region.service.RegionService;

@RestController
@RequestMapping("/api/regions")
public class RegionController {
    
    private final RegionService regionService;

    public RegionController(RegionService regionService) {
        this.regionService = regionService;
    }

    @GetMapping
    public List<RegionResponse> searchRegions(@RequestParam(name = "keyword", defaultValue = "") String keyword) {
        return regionService.searchRegions(keyword);
    }
}
