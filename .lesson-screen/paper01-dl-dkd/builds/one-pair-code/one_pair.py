import torch
import torch.nn.functional as F

frames = torch.tensor([
    [1.0, 0.0],
    [0.0, 1.0],
    [0.6, 0.8],
])
query = torch.tensor([1.2, 1.6])

frames = F.normalize(frames, dim=-1)
query = F.normalize(query, dim=-1)

frame_scores = frames @ query
video_score = frame_scores.max()
