package com.with.space.trade.dto;

import java.time.OffsetDateTime;
import java.util.List;

import org.apache.ibatis.type.Alias;

import lombok.Data;

@Data
@Alias("ItemDetailResponse")
public class ItemDetailResponse {
  private Long itemId;
  private String title;
  private String description;
  private Long price;
  private String status;
  private String regionName;
  private String nickname;
  private int viewCount;
  private long favoriteCount;
  private long chatRoomCount;
  private List<String> imageUrls;
  private OffsetDateTime createdAt;
  private OffsetDateTime updatedAt;
}
