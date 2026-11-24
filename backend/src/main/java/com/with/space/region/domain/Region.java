package com.with.space.region.domain;

import org.apache.ibatis.type.Alias;

@Alias("Region")
public class Region {
    
    private Long regionId;
    private String sido;
    private String sgg;
    private String umd;
    private String ri;
    private String fullName;
    private Double latitude;
    private Double longitude;

}
