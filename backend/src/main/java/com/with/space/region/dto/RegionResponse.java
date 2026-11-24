package com.with.space.region.dto;

import org.apache.ibatis.type.Alias;

import lombok.Data;

@Data
@Alias("RegionResponse")
public class RegionResponse {

    private Long regionId;
    private String fullName;
}
