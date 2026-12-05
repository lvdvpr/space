package com.with.space.trade.dto;

import org.apache.ibatis.type.Alias;

import lombok.Data;

@Data
@Alias("ItemListResponse")
public class ItemListResponse {
  private Long itemId;
  private String imageUrl;
  private String nickname;
  private String umd;
  private String title;
  private Long price;
  private String status;
  private int favoriteCount;
  private int chatRoomCount;
}
